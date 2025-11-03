import type { Request, Response } from "express";
import Confirmation from "../models/Confirmation";

export class ConfirmationControllers {
  static createConfirmation = async (req: Request, res: Response) => {
    console.log("dentro de createConfirmation")
    const confirmation = new Confirmation(req.body);
    try {
      await confirmation.save();
      res.send("Confirmacion generada correctamente");
    } catch (error) {
      console.log(error);
    }
  };

  static getAllconfirmations = async (req: Request, res: Response) => {
    try {
      const confirmations = await Confirmation.find({})
      res.json(confirmations)
    } catch (error) {
      console.log(error);
    }
  };
}
