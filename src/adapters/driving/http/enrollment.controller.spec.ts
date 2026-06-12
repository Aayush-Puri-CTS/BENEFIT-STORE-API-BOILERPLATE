import { EnrollmentController } from "./enrollment.controller";

describe("EnrollmentController", () => {
  it("should be defined", () => {
    const commandBus = { execute: jest.fn() } as any;
    const queryBus = { execute: jest.fn() } as any;
    const prisma = {
      enrollmentApplication: {
        create: jest.fn(),
        update: jest.fn()
      }
    } as any;
    const controller = new EnrollmentController(commandBus, queryBus, prisma);
    expect(controller).toBeDefined();
  });
});
