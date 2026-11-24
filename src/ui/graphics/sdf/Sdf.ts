/**
 * A solid as its signed distance function: distance from a point to its
 * surface, negative inside. Scalar arguments, no vector objects: these run
 * hundreds of thousands of times per shape. Formulas after Inigo Quilez.
 */
export type Sdf = (x: number, y: number, z: number) => number;
