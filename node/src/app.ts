import cors from "cors";
import express from "express";

import authRoutes from "./auth/auth.routes.js";
import departmentRoutes from "./departments/department.routes.js";
import employmentRoutes from "./employment/employment.routes.js";
import hierarchyRoutes from "./hierarchy/hierarchy.routes.js";
import hiringRoutes from "./hiring/hiring.routes.js";
import intelligenceRoutes from "./intelligence/intelligence.routes.js";
import notificationRoutes from "./notifications/notification.routes.js";
import organisationRoutes from "./organisation/organisation.routes.js";
import profileRoutes from "./profile/profile.routes.js";
import profileCvRoutes from "./profile/profile.cv.routes.js";
import projectRoutes from "./projects/project.routes.js";
import referenceRoutes from "./reference.routes.js";
import workRoutes from "./work/work.routes.js";
import { UPLOAD_ROOT } from "./profile/profile.storage.js";

const app = express();

app.use(cors());
app.use(express.json());

// Uploaded profile pictures and work evidence. Local disk for now — see
// profile.storage.ts. Every file was checked by shared/uploadGuard.ts before it
// was stored; these headers are the second wall: the browser must not guess the
// type, a file opened as a page cannot run scripts, and only pictures display
// inline, everything else downloads.
const INLINE_UPLOAD = /\.(jpe?g|png|webp|gif)$/i;

app.use(
  "/uploads",
  express.static(UPLOAD_ROOT, {
    maxAge: "1h",
    dotfiles: "deny",
    index: false,
    setHeaders(res, filePath) {
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader(
        "Content-Security-Policy",
        "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox",
      );
      if (!INLINE_UPLOAD.test(filePath)) {
        res.setHeader("Content-Disposition", "attachment");
      }
    },
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/profiles", profileCvRoutes);
app.use("/api/organisations", organisationRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/work", workRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/hierarchy", hierarchyRoutes);
app.use("/api/hiring", hiringRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/employment", employmentRoutes);
app.use("/api/intelligence", intelligenceRoutes);
app.use("/api/reference", referenceRoutes);

export default app;
