// Creates the test accounts through BetterAuth, so passwords are hashed. Run: npm run seed:users
import { auth } from "@/lib/auth";
import { db, mongoClient } from "@/lib/mongodb";

interface SeedUser {
  name: string;
  email: string;
  password: string;
  role: "admin" | "volunteer" | "donor";
  bloodGroup: string;
  district: string;
  upazila: string;
}

// The same list is in both READMEs
const SEED_USERS: SeedUser[] = [
  {
    name: "Odommo Admin",
    email: "admin@odommo.test",
    password: "Admin@123",
    role: "admin",
    bloodGroup: "A+",
    district: "Dhaka",
    upazila: "Savar",
  },
  {
    name: "Test Volunteer",
    email: "volunteer@odommo.test",
    password: "Volunteer@123",
    role: "volunteer",
    bloodGroup: "B+",
    district: "Dhaka",
    upazila: "Dhamrai",
  },
  {
    name: "Test Donor",
    email: "donor@odommo.test",
    password: "Donor@123",
    role: "donor",
    bloodGroup: "O-",
    district: "Dhaka",
    upazila: "Savar",
  },
];

const seedUsers = async () => {
  // Database and host only, never the username or password
  console.log(`Seeding users into ${db.databaseName} @ ${mongoClient.options.srvHost ?? "custom host"}`);
  const users = db.collection("user");

  for (const { role, ...signUpFields } of SEED_USERS) {
    const { email } = signUpFields;
    const existing = await users.findOne({ email });

    if (!existing) {
      await auth.api.signUpEmail({ body: signUpFields });
    }

    // Sign-up always makes a donor, so set the role here. Running again also unblocks the account.
    await users.updateOne({ email }, { $set: { role, status: "active", updatedAt: new Date() } });
    console.log(`${existing ? "updated" : "created"}  ${role.padEnd(10)} ${email}`);
  }
};

seedUsers()
  .then(() => console.log("Done."))
  .catch((error) => {
    console.error("Seeding failed:", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => mongoClient.close());
