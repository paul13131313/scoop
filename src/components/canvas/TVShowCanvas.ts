import { drawImageCover, drawOutlinedText, drawRoundRect } from "../../utils/canvasHelpers";
import { mainHeadlines, tvDummyHeadlines } from "../../data/headlines";
import { pick, pickN, fillName, randomDateTime } from "../../utils/randomPicker";

export function drawTVShow(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  name: string,
) {
  const W = 1280;
  const H = 720;

  // === Background: blurred photo ===
  ctx.save();
  ctx.filter = "blur(25px) brightness(0.5)";
  drawImageCover(ctx, img, -30, -30, W + 60, H + 60);
  ctx.restore();

  // === Main photo (center) ===
  const photoW = 500;
  const photoH = 420;
  const photoX = W / 2 - photoW / 2 + 100;
  const photoY = 100;
  drawImageCover(ctx, img, photoX, photoY, photoW, photoH);

  // Photo border
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  ctx.strokeRect(photoX, photoY, photoW, photoH);

  // === Program logo (top right) - ワイドナショー style ===
  const logoX = W - 230;
  const logoY = 20;
  // Multi-colored boxes for logo
  const logoColors = ["#e53e3e", "#f6ad55", "#48bb78", "#4299e1"];
  logoColors.forEach((c, i) => {
    drawRoundRect(ctx, logoX + i * 50, logoY, 48, 44, 6, c);
  });
  const logoChars = ["ゲ", "キ", "シ", "ャ"];
  logoChars.forEach((ch, i) => {
    drawOutlinedText(ctx, ch, logoX + i * 50 + 24, logoY + 6, 28, "#fff", "transparent", 0, 900, "center");
  });
  // "+ショー" below
  drawRoundRect(ctx, logoX + 60, logoY + 48, 130, 28, 4, "#ffef41");
  drawOutlinedText(ctx, "＋ショー", logoX + 125, logoY + 50, 18, "#1a1a1a", "transparent", 0, 900, "center");

  // === Headline list (left side) ===
  const headline = fillName(pick(mainHeadlines), name);
  const dummies = pickN(tvDummyHeadlines, 3);

  const hlX = 30;
  let hlY = 120;

  // Main headline (red bar, biggest)
  const mainHlLines = splitTextByWidth(ctx, headline, 340, 24);
  const mainHlH = mainHlLines.length * 34 + 16;
  drawRoundRect(ctx, hlX, hlY, 380, mainHlH, 6, "rgba(229,62,62,0.9)");
  mainHlLines.forEach((line, i) => {
    drawOutlinedText(ctx, line, hlX + 12, hlY + 10 + i * 34, 24, "#fff", "transparent", 0, 900);
  });
  hlY += mainHlH + 12;

  // Dummy headlines
  const barColors = ["rgba(49,130,206,0.85)", "rgba(56,161,105,0.85)", "rgba(128,90,213,0.85)"];
  dummies.forEach((d, i) => {
    const lines = splitTextByWidth(ctx, d, 340, 18);
    const h = lines.length * 26 + 12;
    drawRoundRect(ctx, hlX, hlY, 380, h, 4, barColors[i]);
    lines.forEach((line, li) => {
      drawOutlinedText(ctx, line, hlX + 10, hlY + 8 + li * 26, 18, "#fff", "transparent", 0, 700);
    });
    hlY += h + 8;
  });

  // === Bottom L-shaped telop ===
  // Red "速報" banner
  ctx.fillStyle = "rgba(229,62,62,0.95)";
  ctx.fillRect(0, H - 100, 100, 40);
  drawOutlinedText(ctx, "速 報", 50, H - 96, 24, "#fff", "transparent", 0, 900, "center");

  // Blue gradient telop bar
  const telopGrad = ctx.createLinearGradient(0, H - 60, 0, H);
  telopGrad.addColorStop(0, "rgba(26,32,44,0.95)");
  telopGrad.addColorStop(1, "rgba(44,82,130,0.95)");
  ctx.fillStyle = telopGrad;
  ctx.fillRect(0, H - 60, W, 60);

  // Telop text
  const telopText = fillName(`【速報】${name}の熱愛をスクープ！ 関係者への取材で判明`, name);
  drawOutlinedText(ctx, telopText, 20, H - 50, 26, "#fff", "transparent", 0, 900);

  // === Top left: "提供映像" ===
  ctx.save();
  ctx.font = '400 14px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("提供映像", 30, H - 130);
  ctx.restore();

  // === Bottom right: timestamp ===
  const dt = randomDateTime();
  ctx.save();
  ctx.font = '700 14px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";
  ctx.fillText(dt, W - 20, H - 68);
  ctx.restore();

  // === Watermark (semi-transparent) ===
  ctx.save();
  ctx.font = '900 80px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "rgba(255,255,255,0.04)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("GTV", W / 2 + 100, H / 2);
  ctx.restore();
}

/** テキストを指定幅で折り返し分割 */
function splitTextByWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  fontSize: number,
): string[] {
  ctx.save();
  ctx.font = `900 ${fontSize}px "Noto Sans JP", sans-serif`;
  const lines: string[] = [];
  let line = "";
  for (const char of [...text]) {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = char;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  ctx.restore();
  return lines;
}
