"use client";

import { PixelSprite, type Expression } from "./PixelGirl";

// Pixel-art guy for cola.exe: short black hair, black tank top, blue trousers.
// Same 16x22 canvas as PixelGirl so the two are interchangeable in the game.
export const GUY_PALETTE: Record<string, string> = {
  O: "#4a3558", // outline
  K: "#1d1a22", // black hair + tank top
  k: "#4b4456", // black highlight
  S: "#f3c9a8", // skin
  E: "#2b2038", // eyes
  B: "#f09a86", // blush
  M: "#b8495a", // mouth
  W: "#ffffff", // teeth + sneakers
  T: "#7cc4ff", // tear
  R: "#ff5f8f", // heart eyes
  J: "#4a86dc", // blue trousers
  j: "#346bbb", // trousers shade
};

// 4 rows x 8 cols painted over the face (rows 5-8, cols 4-11)
const FACES: Record<Expression, string[]> = {
  neutral:   ["SSSSSSSS", "SESSSSES", "SSSSSSSS", "SSSMMSSS"],
  blink:     ["SSSSSSSS", "SEESSEES", "SSSSSSSS", "SSSMMSSS"],
  happy:     ["SESSSSES", "ESESSESE", "BSSSSSSB", "SSMWWMSS"],
  love:      ["RSRSSRSR", "RRRSSRRR", "SRSSSSRS", "SSMMMMSS"],
  wink:      ["SSSSSSSS", "SESSSEES", "BSSSSSSB", "SSSMMMSS"],
  surprised: ["SESSSSES", "SESSSSES", "SSSMMSSS", "SSSMMSSS"],
  sleepy:    ["SSSSSSSS", "SEESSEES", "SSSSSSSS", "SSSSOSSS"],
  sad:       ["SSESSESS", "SESSSSES", "STSSSSTS", "SSSOOSSS"],
  dizzy:     ["ESESSESE", "SESSSSES", "ESESSESE", "SSSMMSSS"],
  smug:      ["SSSSSSSS", "SEESSEES", "SSSSSSSM", "SSSSMMMS"],
  sip:       ["SSSSSSSS", "SEESSEES", "BSSSSSSB", "SSSSOSSS"],
};

const BODY = [
  "....OOOOOOOO....",
  "...OKKKKKKKKO...",
  "..OKKKkkKKKKKO..",
  "..OKKKKKSKKKKO..",
  "..OKSSSSSSSSKO..",
  "..OKSSSSSSSSKO..",
  ".OSSSSSSSSSSSSO.",
  ".OSSSSSSSSSSSSO.",
  "..OSSSSSSSSSSO..",
  "...OOSSSSSSOO...",
  "...OSKSSSSKSO...",
  "..OSSKKSSKKSSO..",
  "..OSOKKKKKKOSO..",
  "..OSOKKKKKKOSO..",
  "..OSOKKKKKKOSO..",
  "..OSOKKKKKKOSO..",
  "..OSOJJJJJJOSO..",
  "...OOJJJJJJOO...",
];

// arm raised to the mouth (holding a can) replaces rows 9-17
const ARM_UP = [
  "...OOSSSSSSOSSO.",
  "...OSKSSSSKSOSO.",
  "..OSSKKSSKKSSSO.",
  "..OSOKKKKKKOOO..",
  "..OSOKKKKKKO....",
  "..OSOKKKKKKO....",
  "..OSOKKKKKKO....",
  "..OSOJJJJJJO....",
  "...OOJJJJJJO....",
];

const LEGS_IDLE = ["....OJJOOJJO....", "....OjjOOjjO....", "...OWWWOOWWWO...", "...OOOOOOOOOO..."];
const LEGS_A = ["...OJJO..OJJO...", "...OjjO..OjjO...", "..OWWWO..OWWWO..", "..OOOOO..OOOOO.."];
const LEGS_B = ["....OJJJJJJO....", ".....OjjjjO.....", "....OWWWWWO.....", "....OOOOOOO....."];

export function buildGuyGrid(frame: 0 | 1 | 2 = 0, expression: Expression = "neutral") {
  const legs = frame === 1 ? LEGS_A : frame === 2 ? LEGS_B : LEGS_IDLE;
  const rows = [...BODY, ...legs];
  FACES[expression].forEach((face, i) => {
    rows[5 + i] = rows[5 + i].slice(0, 4) + face + rows[5 + i].slice(12);
  });
  if (expression === "sip") ARM_UP.forEach((row, i) => (rows[9 + i] = row));
  return rows;
}

type Props = { scale?: number; frame?: 0 | 1 | 2; expression?: Expression; className?: string };

export default function PixelGuy({ scale, frame = 0, expression = "neutral", className }: Props) {
  return <PixelSprite grid={buildGuyGrid(frame, expression)} palette={GUY_PALETTE} scale={scale} className={className} />;
}
