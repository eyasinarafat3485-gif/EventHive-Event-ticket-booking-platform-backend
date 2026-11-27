// import type { Request, Response } from "express";
// import { eventService } from "./event.service";

// const createEvent = async (req: Request, res: Response) => {
//   try {
//     const result = await eventService.createEventIntoDB(req.body);
//     res.status(201).json({
//       success: true,
//       message: "Event created successfully",
//       data: result,
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: error?.message,
//       error: error,
//     });
//   }
// };

// const getAllEvents = async (req: Request, res: Response) => {
//   try {
//     const result = await eventService.getAllEventFromDB(
//       req.query.search as string | undefined
//     );

//     res.status(200).json({
//       success: true,
//       message: "Events retrieved successfully",
//       data: result.rows,
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export const eventController = {
//   createEvent,
//   getAllEvents,
// };




import type { Request, Response } from "express";
import { eventService } from "./event.service";

const createEvent = async (req: Request, res: Response) => {
  try {
    const result = await eventService.createEventIntoDB(req.body);

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Internal Server Error",
    });
  }
};

const getAllEvents = async (req: Request, res: Response) => {
  try {
    const search =
      typeof req.query.search === "string"
        ? req.query.search
        : undefined;

    const result = await eventService.getAllEventFromDB(search);

    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Internal Server Error",
    });
  }
};

export const eventController = {
  createEvent,
  getAllEvents,
};
