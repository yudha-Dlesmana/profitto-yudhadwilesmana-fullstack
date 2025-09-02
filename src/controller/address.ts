import { client } from "../database/connection";
import type { Request, Response } from "express";

export async function postAddress(req: Request, res: Response) {
  const { addressId, name, address } = req.body;
  const query = `
  INSET INTO address
  values (${addressId}, ${name}, ${address})`;

  try {
    await client.connect();
    const address = await client.query(query);
    res.status(201).json({
      code: 201,
      message: "success",
      data: address,
    });
  } catch (err: any) {
    res.status(400).json({
      code: 400,
      message: err,
      data: null,
    });
  } finally {
    await client.end();
  }
}
