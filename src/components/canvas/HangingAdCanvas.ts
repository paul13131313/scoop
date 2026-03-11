import { drawImageCover, drawPixelated, drawOutlinedText, drawRoundRect } from "../../utils/canvasHelpers";
import { mainHeadlines, dummyHeadlines } from "../../data/headlines";
import { pick, pickN, fillName, randomIssue } from "../../utils/randomPicker";

export function drawHangingAd(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  name: string,
) {
  const W = 1000;
  const H = 700;

  // Background: white
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, H);

  // Red border
  ctx.strokeStyle = "#e53e3e";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, W - 8, H - 8);

  // === Top: Magazine logo area ===
  // Red bar at top
  ctx.fillStyle = "#e53e3e";
  ctx.fillRect(8, 8, W - 16, 70);

  // Magazine name
  drawOutlinedText(ctx, "週刊ゲキシャ", 30, 18, 42, "#fff", "transparent", 0, 900, "left");

  // Issue number
  const issue = randomIssue();
  ctx.save();
  ctx.font = '700 14px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#ffef41";
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText(issue, W - 30, 20);
  ctx.fillStyle = "#fff";
  ctx.font = '400 12px "Noto Sans JP", sans-serif';
  ctx.fillText("毎週木曜日発売", W - 30, 50);
  ctx.restore();

  // === Main headline (center, huge) ===
  const headline = fillName(pick(mainHeadlines), name);
  // Split headline into lines for impact
  const midPoint = Math.ceil(headline.length / 2);
  // Find a good break point near the middle
  let breakIdx = midPoint;
  for (let i = midPoint; i >= midPoint - 5 && i > 0; i--) {
    if ("！？」。、 ".includes(headline[i])) {
      breakIdx = i + 1;
      break;
    }
  }
  const line1 = headline.slice(0, breakIdx);
  const line2 = headline.slice(breakIdx);

  // Main headline - red emphasis parts
  drawOutlinedText(ctx, line1, W / 2, 110, 52, "#e53e3e", "#fff", 3, 900, "center");
  drawOutlinedText(ctx, line2, W / 2, 175, 52, "#1a1a1a", "#fff", 2, 900, "center");

  // === Photo (pixelated, center-right) ===
  const photoW = 240;
  const photoH = 200;
  const photoX = W / 2 - photoW / 2;
  const photoY = 250;
  drawPixelated(ctx, img, photoX, photoY, photoW, photoH, 6);

  // Photo border
  ctx.strokeStyle = "#1a1a1a";
  ctx.lineWidth = 2;
  ctx.strokeRect(photoX, photoY, photoW, photoH);

  // Photo label
  ctx.save();
  ctx.fillStyle = "#ffef41";
  ctx.fillRect(photoX, photoY + photoH - 28, photoW, 28);
  ctx.font = '900 14px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#1a1a1a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`本誌が撮影した${name}`, photoX + photoW / 2, photoY + photoH - 14);
  ctx.restore();

  // === Side headlines (left and right of photo) ===
  const dummies = pickN(dummyHeadlines, 4);

  // Left side headlines
  const leftX = 30;
  let yPos = 260;

  // Headline with yellow bg
  drawRoundRect(ctx, leftX, yPos, 270, 30, 4, "#ffef41");
  drawOutlinedText(ctx, dummies[0], leftX + 8, yPos + 4, 18, "#1a1a1a", "transparent", 0, 900);
  yPos += 50;

  drawOutlinedText(ctx, dummies[1], leftX, yPos, 16, "#1a1a1a", "transparent", 0, 700);
  yPos += 40;

  // Right side headlines
  const rightX = W - 30;
  yPos = 260;
  ctx.save();
  ctx.textAlign = "right";

  drawRoundRect(ctx, rightX - 270, yPos, 270, 30, 4, "#e53e3e");
  drawOutlinedText(ctx, dummies[2], rightX - 8, yPos + 4, 18, "#fff", "transparent", 0, 900, "right");
  yPos += 50;

  drawOutlinedText(ctx, dummies[3], rightX, yPos, 16, "#1a1a1a", "transparent", 0, 700, "right");
  ctx.restore();

  // === Bottom area ===
  // More small headlines
  ctx.save();
  ctx.font = '700 14px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#666";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  const bottomHeadlines = [
    "袋とじ企画 今週のグラビア",
    "独自ランキング 好きな芸能人TOP30",
    "連載コラム 業界の裏話",
  ];
  bottomHeadlines.forEach((h, i) => {
    ctx.fillText("■ " + h, 30, 480 + i * 28);
  });
  ctx.restore();

  // Thick bottom red line
  ctx.fillStyle = "#e53e3e";
  ctx.fillRect(8, H - 60, W - 16, 4);

  // Price
  ctx.save();
  ctx.font = '900 18px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#1a1a1a";
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";
  ctx.fillText("定価450円（税込）", W - 30, H - 20);
  ctx.restore();

  // Small red logo bottom-left
  ctx.fillStyle = "#e53e3e";
  ctx.fillRect(20, H - 50, 120, 35);
  drawOutlinedText(ctx, "週刊ゲキシャ", 25, H - 47, 18, "#fff", "transparent", 0, 900);

  // Barcode-like decoration
  ctx.save();
  ctx.fillStyle = "#1a1a1a";
  for (let i = 0; i < 30; i++) {
    const bw = Math.random() > 0.5 ? 2 : 1;
    ctx.fillRect(160 + i * 4, H - 50, bw, 35);
  }
  ctx.restore();
}
