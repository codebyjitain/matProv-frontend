import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import subjectReducer from "../features/subject/subjectSlice";
import materialReducer from "../features/material/materialSlice";
import statsReducer from "../features/stats/statsSlice";
import branchReducer from "../features/branch/branchSlice";
import paperReducer from "../features/paper/paperSlice";
import linkReducer from "../features/link/linkSlice";
import adminReducer from '../features/admin/adminSlice'
import exploreReducer from '../features/explore/exploreSlice'
import subjectDetailReducer from '../features/subjectDetail/subjectDetailSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    subject: subjectReducer,
    material: materialReducer,
    stats: statsReducer,
    branch: branchReducer,
    paper: paperReducer,
    link: linkReducer,
    admin: adminReducer,
    explore: exploreReducer,
    subjectDetail: subjectDetailReducer
  },
});

export default store;
