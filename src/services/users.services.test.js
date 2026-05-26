const usersService = require("./users.service");
const usersRepository = require("../repositories/users.repository");

// Mock le repository
jest.mock("../repositories/users.repository");

describe("Users Service", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("createUser", () => {
    it("should create a user with a valid name", async () => {
      // Arrange
      const mockUser = {
        id: "123e4567-e89b-12d3-a456-426614174000",
        name: "John Doe",
      };
      usersRepository.createUser.mockResolvedValue(mockUser);

      // Act
      const result = await usersService.createUser("John Doe");

      // Assert
      expect(result).toEqual(mockUser);
      expect(usersRepository.createUser).toHaveBeenCalledTimes(1);
      expect(usersRepository.createUser).toHaveBeenCalledWith({
        name: "John Doe",
        id: expect.any(String),
      });
    });

    it("should throw an error when name is not provided", async () => {
      // Act & Assert
      await expect(usersService.createUser()).rejects.toThrow("Name required");
      expect(usersRepository.createUser).not.toHaveBeenCalled();
    });

    it("should throw an error when name is an empty string", async () => {
      // Act & Assert
      await expect(usersService.createUser("")).rejects.toThrow(
        "Name required",
      );
      expect(usersRepository.createUser).not.toHaveBeenCalled();
    });

    it("should throw an error when name is null", async () => {
      // Act & Assert
      await expect(usersService.createUser(null)).rejects.toThrow(
        "Name required",
      );
      expect(usersRepository.createUser).not.toHaveBeenCalled();
    });

    it("should generate a unique UUID for each user", async () => {
      // Arrange
      usersRepository.createUser.mockResolvedValue({});

      // Act
      await usersService.createUser("User 1");
      const firstCallArgs = usersRepository.createUser.mock.calls[0][0];

      await usersService.createUser("User 2");
      const secondCallArgs = usersRepository.createUser.mock.calls[1][0];

      // Assert
      expect(firstCallArgs.id).not.toEqual(secondCallArgs.id);
    });
  });
});
