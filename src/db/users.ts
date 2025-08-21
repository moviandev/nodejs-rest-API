import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  authentication: {
    password: { type: String, required: true, select: false },
    salt: { type: String, select: false },
    sessionToken: { type: String, select: false },
  }
});

export const UserModel = mongoose.model('User', userSchema);

export const getUsers = async () => await UserModel.find();
export const getUserByEmail = async (email: string) => await UserModel.findOne({ email });
export const getUserBySessionToken = async (sessionToken: string) => await UserModel.findOne({ 'authentication.sessionToken': sessionToken });
export const getUserById = async (id: string) => await UserModel.findById(id);
export const createUser = async (userData: Record<string, any>) => {
  const user = new UserModel(userData);
  return await user.save();
}
export const deleteUserById = async (id: string) => UserModel.findByIdAndDelete(id);
export const updateUserById = async (id: string, userData: Record<string, any>) => await UserModel.findByIdAndUpdate(id, userData, { new: true });