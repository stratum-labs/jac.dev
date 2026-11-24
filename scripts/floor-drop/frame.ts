import type { Quat } from "@/ui/graphics/quaternion/quat";
import type { Vec3 } from "@/ui/graphics/vector/vec3";

/** Where a jack is on one frame of its fall. */
export type Frame = { position: Vec3; orientation: Quat };
