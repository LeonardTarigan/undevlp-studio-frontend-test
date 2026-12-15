export const roomBeds = ["single", "double", "sofa_bed"] as const;

export type RoomBed = (typeof roomBeds)[number];
