import type { Quat } from "@/ui/graphics/quaternion/Quat";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** Where a jack is on one frame of its fall. */
export type Frame = { position: Vec3; orientation: Quat };
