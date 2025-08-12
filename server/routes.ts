import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { predictionRequestSchema, type PredictionResponse } from "@shared/schema";
import { spawn } from "child_process";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // T-shirt size prediction endpoint
  app.post("/api/predict-size", async (req, res) => {
    try {
      // Validate request body
      const validationResult = predictionRequestSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          message: "Invalid input data",
          errors: validationResult.error.errors,
        });
      }

      const inputData = validationResult.data;

      // Call Python ML model
      const prediction = await callMLModel(inputData);

      // Store prediction in memory
      await storage.createPrediction({
        ...inputData,
        predicted_size: prediction.predicted_size,
        confidence: prediction.confidence,
      });

      res.json(prediction);
    } catch (error) {
      console.error("Prediction error:", error);
      res.status(500).json({
        message: "Failed to predict size. Please try again.",
      });
    }
  });

  // Get prediction history
  app.get("/api/predictions", async (req, res) => {
    try {
      const predictions = await storage.getPredictions();
      res.json(predictions);
    } catch (error) {
      console.error("Error fetching predictions:", error);
      res.status(500).json({
        message: "Failed to fetch predictions",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

async function callMLModel(inputData: any): Promise<PredictionResponse> {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(process.cwd(), "server", "ml", "predictor.py");
    
    const pythonProcess = spawn("python", [scriptPath], {
      stdio: ["pipe", "pipe", "pipe"],
    });

    // Send input data to Python script
    pythonProcess.stdin.write(JSON.stringify(inputData));
    pythonProcess.stdin.end();

    let output = "";
    let errorOutput = "";

    pythonProcess.stdout.on("data", (data) => {
      output += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on("close", (code) => {
      if (code === 0) {
        try {
          const result = JSON.parse(output.trim());
          resolve(result);
        } catch (error) {
          reject(new Error("Failed to parse ML model output"));
        }
      } else {
        reject(new Error(`ML model failed: ${errorOutput}`));
      }
    });

    pythonProcess.on("error", (error) => {
      reject(new Error(`Failed to start ML model: ${error.message}`));
    });
  });
}
