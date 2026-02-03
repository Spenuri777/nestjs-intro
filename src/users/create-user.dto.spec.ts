import { validate } from "class-validator";
import { CreateUserDto } from "./create-user.dto";

describe("CreateUserDto", () => {
  let dto = new CreateUserDto();

  beforeEach(() => {
    dto = new CreateUserDto();
    dto.email = "test@test.com";
    dto.name = "Jakub";
    dto.password = "123456A#";
  });

  it("should validate complete valid data", async () => {
    const errors = await validate(dto);

    expect(errors.length).toBe(0);
  });

  it("show fail on invalid email", async () => {
    dto.email = "test";

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe("email");
    expect(errors.at(0)?.constraints).toHaveProperty("isEmail");
  });

  const testPassword = async (password: string, message: string) => {
    dto.password = password;
    const errors = await validate(dto);
    const passwordError = errors.find((error) => error.property === "password");
    expect(passwordError).not.toBeUndefined();
    const messages = Object.values(passwordError?.constraints ?? {});
    expect(messages).toContain(message);
  };

  it("should fail without 1 uppercase letter", async () => {
    await testPassword(
      "abcdef",
      "Password must contain at least 1 uppercase letter",
    );
  });

  it("should fail without at least 1 number", async () => {
    await testPassword("abcdefA", "Password must contain at least 1 number");
  });

  it("should fail without at least 1 special character", async () => {
    await testPassword(
      "abcdefA1",
      "Password must contain at least 1 special character",
    );
  });
});
