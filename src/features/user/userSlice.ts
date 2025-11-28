import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface profileData {
  userName: string;
  firstName: string;
  lastName: string;
  github: string;
  leetcode: string;
  linkedin: string;
  twitter: string;
  bio: string;
  birthday: string;
  location: string;
  website: string;
  avatar: string;
}

interface solvedCount {
  Easy: number;
  Medium: number;
  Hard: number;
}

interface metaData {
  solvedCounts: solvedCount;
  matchPlayed: number;
  matchWon: number;
  matchLost: number;
  highestStreak: number;
  timeSpentSolving: number;
  rating: number;
  email: string;
}

interface state {
  profileData: Partial<profileData>;
  metaData: Partial<metaData>;
}

const initialValue = {
  profileData: {},
  metaData: {},
};
function addProfile(state: state, action: PayloadAction<Partial<profileData>>) {
  state.profileData = action.payload;
}

function addMeta(state: state, action: PayloadAction<Partial<metaData>>) {
  state.metaData = action.payload;
}

export const todoSlice = createSlice({
  name: "userInfo",
  initialState: initialValue,
  reducers: {
    addProfileData: addProfile,
    addMetaData: addMeta,
  },
});

export const { addProfileData, addMetaData } = todoSlice.actions;

export default todoSlice.reducer;

export type { state };
