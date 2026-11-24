import { axisAngle } from "@/ui/graphics/quaternion/axis-angle";
import { multiply } from "@/ui/graphics/quaternion/multiply";
import type { Quat } from "@/ui/graphics/solid-stage/stage-types";

/** Turned `yaw` radians about the vertical, after `turn`. */
export const yawed = (yaw: number, turn: Quat = [0, 0, 0, 1]): Quat => multiply(axisAngle([0, 1, 0], yaw), turn);
