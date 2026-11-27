-- Create the Role enum
CREATE TYPE "Role" AS ENUM ('PATRON', 'LIBRARIAN');

-- Add the role column to User
ALTER TABLE "User"
ADD COLUMN "role" "Role" NOT NULL DEFAULT 'PATRON';