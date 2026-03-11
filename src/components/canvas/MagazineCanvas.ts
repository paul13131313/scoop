import { drawImageCover, drawOutlinedText, drawVerticalText, drawArrow } from "../../utils/canvasHelpers";
import { mainHeadlines, subHeadlines, captions, arrowLabels } from "../../data/headlines";
import { pick, fillName, randomInt } from "../../utils/randomPicker";

export function drawMagazine(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  name: string,
) {
  const W = 1200;
  const H = 800;

  // Background: black
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);

  // === Left page: Main photo (tilted) ===
  ctx.save();
  const photoX = 30;
  const photoY = 30;
  const photoW = 580;
  const photoH = 680;
  ctx.translate(photoX + photoW / 2, photoY + photoH / 2);
  ctx.rotate((-3 * Math.PI) / 180);
  ctx.translate(-(photoX + photoW / 2), -(photoY + photoH / 2));
  drawImageCover(ctx, img, photoX, photoY, photoW, photoH);

  // Dark overlay on bottom of photo
  const grad = ctx.createLinearGradient(photoX, photoY + photoH - 200, photoX, photoY + photoH);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.8)");
  ctx.fillStyle = grad;
  ctx.fillRect(photoX, photoY + photoH - 200, photoW, 200);
  ctx.restore();

  // Caption on photo bottom
  const captionText = fillName(pick(captions), name);
  drawOutlinedText(ctx, captionText, 50, H - 130, 18, "#ffef41", "#000", 3, 700);

  // Arrow pointing to photo
  const arrowToX = randomInt(200, 400);
  const arrowToY = randomInt(200, 500);
  drawArrow(ctx, arrowToX + 120, arrowToY - 60, arrowToX, arrowToY, "#fff", 3);
  const arrowLabel = fillName(pick(arrowLabels), name);
  drawOutlinedText(ctx, arrowLabel, arrowToX + 130, arrowToY - 80, 20, "#fff", "#000", 4, 900);

  // Sub photo (bottom-left, zoomed version)
  const subX = 40;
  const subY = H - 200;
  const subW = 180;
  const subH = 150;
  ctx.save();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  ctx.strokeRect(subX, subY, subW, subH);
  // Draw zoomed crop
  const zoomSx = img.naturalWidth * 0.2;
  const zoomSy = img.naturalHeight * 0.1;
  const zoomSw = img.naturalWidth * 0.5;
  const zoomSh = img.naturalHeight * 0.5;
  ctx.drawImage(img, zoomSx, zoomSy, zoomSw, zoomSh, subX, subY, subW, subH);
  ctx.restore();

  // Sub photo caption
  drawOutlinedText(ctx, "別角度からの決定的瞬間", subX, subY + subH + 8, 11, "#ccc", "#000", 2, 400);

  // === Right page: Headlines ===

  // Red label at top right
  const labelText = "独占スクープ";
  ctx.fillStyle = "#e53e3e";
  ctx.fillRect(640, 30, 200, 36);
  drawOutlinedText(ctx, labelText, 645, 33, 22, "#fff", "transparent", 0, 900);

  // Magazine logo
  ctx.save();
  ctx.font = '900 16px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#e53e3e";
  ctx.textAlign = "right";
  ctx.fillText("GEKISHA FRIDAY", W - 40, 50);
  ctx.restore();

  // Main headline (vertical, huge white text)
  const headline = fillName(pick(mainHeadlines), name);
  const chars = [...headline];
  // Split into 2 columns if long
  const col1Chars = chars.slice(0, Math.ceil(chars.length / 2));
  const col2Chars = chars.slice(Math.ceil(chars.length / 2));

  drawVerticalText(ctx, col1Chars.join(""), W - 120, 80, 64, "#fff", 6, 900, "#000", 4);
  drawVerticalText(ctx, col2Chars.join(""), W - 200, 80, 64, "#fff", 6, 900, "#000", 4);

  // Sub headline (vertical, smaller, yellow)
  const sub = fillName(pick(subHeadlines), name);
  const subChars = [...sub];
  const subCol1 = subChars.slice(0, Math.ceil(subChars.length / 2));
  const subCol2 = subChars.slice(Math.ceil(subChars.length / 2));
  drawVerticalText(ctx, subCol1.join(""), W - 300, 100, 18, "#ffef41", 3, 700);
  drawVerticalText(ctx, subCol2.join(""), W - 325, 100, 18, "#ffef41", 3, 700);

  // Article body text (small vertical dummy text)
  const bodyText = "本誌記者が七日間にわたる張り込み取材を敢行した結果ついに二人の関係を裏付ける決定的な証拠を入手することに成功した";
  drawVerticalText(ctx, bodyText, W - 380, 80, 12, "#999", 2, 400);

  // Page numbers
  ctx.save();
  ctx.font = '400 12px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#666";
  ctx.textAlign = "left";
  ctx.fillText("42", 15, H - 15);
  ctx.textAlign = "right";
  ctx.fillText("43", W - 15, H - 15);
  ctx.restore();

  // Center fold line
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(W / 2, 0);
  ctx.lineTo(W / 2, H);
  ctx.stroke();
  ctx.restore();
}
