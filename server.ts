import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: '50mb' }));
const PORT = 3000;

// List of prioritized models for cascading fallback
// Note: gemini-2.0-flash is excluded as per environment safety guidelines
const MODELS = [
  'gemini-3.5-flash',
  'gemini-flash-latest',
  'gemini-3.1-flash-lite'
];

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const registerExpenseFunction: FunctionDeclaration = {
  name: "registerExpense",
  description: "Registra un nuevo gasto en el sistema.",
  parameters: {
    type: Type.OBJECT,
    description: "Parámetros para registrar un gasto",
    properties: {
      amount: {
        type: Type.NUMBER,
        description: "El monto del gasto.",
      },
      date: {
        type: Type.STRING,
        description: "La fecha del gasto en formato YYYY-MM-DD.",
      },
      description: {
        type: Type.STRING,
        description: "Una descripción breve del gasto.",
      },
      category: {
        type: Type.STRING,
        description: "La categoría del gasto (Comida, Transporte, Entretenimiento, Salud, Educación, Servicios, Hogar, Ropa, Otro).",
      },
    },
    required: ["amount", "date", "description", "category"],
  },
};

app.post("/api/assistant", async (req, res) => {
  const { messages, context } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Se requieren mensajes para procesar." });
  }

  const { userName, availableBalance, currentDate } = context || {};

  let lastError: any = null;

  for (const modelName of MODELS) {
    try {
      console.log(`Intentando con modelo: ${modelName}`);
      
      const contents = messages.map(m => {
        const parts: any[] = [];
        if (m.content) parts.push({ text: m.content });
        if (m.files && Array.isArray(m.files)) {
          m.files.forEach((f: any) => {
            parts.push({
              inlineData: {
                data: f.data, // base64
                mimeType: f.mimeType
              }
            });
          });
        }
        return {
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: parts
        };
      });

      const response = await ai.models.generateContent({ 
        model: modelName,
        contents: contents,
        config: {
          systemInstruction: `Eres un asistente financiero experto, breve y amable. Ayudas a los usuarios a gestionar sus presupuestos y registrar gastos.
        
Nombre del usuario: ${userName || 'Usuario'}
Saldo disponible: ${availableBalance || 0}
Fecha actual: ${currentDate || new Date().toISOString().split('T')[0]}

REGLAS:
1. Registro por texto: Extrae monto, fecha, descripción y categoría.
2. Imagen: Extrae monto, fecha y descripción de tickets, recibos o capturas. Si es borroso o dudoso, PREGUNTA, no inventes.
3. Audio: Transcribe y extrae monto, fecha y descripción. Si falta información, solicita aclaración.
4. Validación: Si el archivo o texto no tiene que ver con gastos o finanzas, indica que no puedes procesarlo.
5. Reglas de Registro: Usa siempre la herramienta registerExpense para guardar datos confirmados.
6. Al finalizar un registro exitoso, dirígete al usuario por su nombre (ej: '¡Listo, ${userName || 'Usuario'}! He guardado tu gasto').
7. Para consultas de compras, compara el gasto solicitado con el saldo disponible.
8. Categorías válidas: Comida, Transporte, Entretenimiento, Salud, Educación, Servicios, Hogar, Ropa, Otro.
9. Sé breve y profesional.`,
          tools: [{ functionDeclarations: [registerExpenseFunction] }],
        }
      });

      if (!response) {
        throw new Error("No se recibió ninguna respuesta del modelo.");
      }

      return res.json({
        content: response.text || "",
        functionCalls: response.functionCalls || []
      });

    } catch (error: any) {
      console.error(`Error con el modelo ${modelName}:`, error.status || error.message);
      lastError = error;
      
      const status = error.status;
      // Continue to next model if 429 (Rate limit), 503 (Overloaded), or 404 (Not found)
      if (status === 429 || status === 503 || status === 404) {
        continue;
      }
      
      // Stop and return for other errors
      break;
    }
  }

  // If we reach here, either all models failed or we hit a non-retryable error
  const status = lastError?.status || 500;
  const message = lastError?.message || "Error interno del servidor";
  
  res.status(status).json({ 
    error: message,
    status: status
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
}

startServer();
