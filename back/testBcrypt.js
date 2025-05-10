import bcryptjs from "bcryptjs";

const testPassword = async () => {
    const plainPassword = "test123";
    const hashedPassword = await bcryptjs.hash(plainPassword, 10);
    console.log("Hashed password:", hashedPassword);

    const isMatch = await bcryptjs.compare(plainPassword, hashedPassword);
    console.log("Password match:", isMatch);
};

testPassword();