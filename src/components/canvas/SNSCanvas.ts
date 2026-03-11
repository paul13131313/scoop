import { drawImageCover, drawRoundRect, drawOutlinedText } from "../../utils/canvasHelpers";
import { mainHeadlines, snsReactions, snsUsernames, trendTexts } from "../../data/headlines";
import { pick, pickN, fillName, randomInt, randomBuzzNumbers } from "../../utils/randomPicker";

export function drawSNS(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  name: string,
) {
  const W = 600;
  const H = 1000;

  // Background: white
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, H);

  // === Status bar (top) ===
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, 44);
  ctx.save();
  ctx.font = '700 16px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#1a1a1a";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("17:30", 24, 22);
  // Right side icons (simplified)
  ctx.textAlign = "right";
  ctx.font = '400 14px "Noto Sans JP", sans-serif';
  ctx.fillText("⚡ 98", W - 20, 22);
  ctx.restore();

  // Thin separator
  ctx.fillStyle = "#e5e7eb";
  ctx.fillRect(0, 44, W, 1);

  // === Posts ===
  let y = 50;
  const posts = generatePosts(name, img);

  for (const post of posts) {
    if (y > H - 80) break;
    y = drawPost(ctx, post, y, W, img);
  }

  // === Bottom navigation bar ===
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, H - 56, W, 56);
  ctx.fillStyle = "#e5e7eb";
  ctx.fillRect(0, H - 56, W, 1);

  // "返信をポスト" input
  drawRoundRect(ctx, 16, H - 100, W - 32, 36, 18, "#f3f4f6");
  ctx.save();
  ctx.font = '400 14px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#9ca3af";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("返信をポスト", 36, H - 82);
  ctx.restore();

  // Nav icons
  const navIcons = ["🏠", "🔍", "✏️", "🔔", "✉️"];
  const navSpacing = W / (navIcons.length + 1);
  ctx.save();
  ctx.font = "22px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  navIcons.forEach((icon, i) => {
    ctx.fillText(icon, navSpacing * (i + 1), H - 28);
  });
  ctx.restore();
}

interface Post {
  display: string;
  handle: string;
  time: string;
  text: string;
  hasImage: boolean;
  verified: boolean;
  likes: string;
  rts: string;
  replies: string;
  views: string;
}

function generatePosts(name: string, _img: HTMLImageElement): Post[] {
  const headline = fillName(pick(mainHeadlines), name);
  const reactions = pickN(snsReactions, 5);
  const users = pickN(snsUsernames, 6);

  const posts: Post[] = [];

  // First post: breaking news with image
  const mainBuzz = randomBuzzNumbers();
  posts.push({
    display: users[0].display,
    handle: users[0].handle,
    time: "5分",
    text: `【速報】${headline}\nバレちゃったねw`,
    hasImage: true,
    verified: true,
    likes: mainBuzz.likes,
    rts: mainBuzz.rts,
    replies: mainBuzz.replies,
    views: mainBuzz.views,
  });

  // Reply posts
  for (let i = 0; i < 5; i++) {
    const buzz = randomBuzzNumbers();
    posts.push({
      display: users[Math.min(i + 1, users.length - 1)].display,
      handle: users[Math.min(i + 1, users.length - 1)].handle,
      time: `${randomInt(1, 12)}時間`,
      text: reactions[i],
      hasImage: false,
      verified: Math.random() > 0.7,
      likes: buzz.likes,
      rts: buzz.rts,
      replies: buzz.replies,
      views: buzz.views,
    });
  }

  return posts;
}

function drawPost(
  ctx: CanvasRenderingContext2D,
  post: Post,
  startY: number,
  W: number,
  img: HTMLImageElement,
): number {
  let y = startY + 12;
  const leftMargin = 66;
  const contentWidth = W - leftMargin - 20;

  // Profile icon (circle)
  ctx.save();
  ctx.beginPath();
  ctx.arc(36, y + 18, 20, 0, Math.PI * 2);
  ctx.fillStyle = `hsl(${Math.random() * 360}, 40%, 80%)`;
  ctx.fill();
  // Initial letter
  ctx.font = '700 16px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#555";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText([...post.display][0], 36, y + 19);
  ctx.restore();

  // Display name + handle + time
  ctx.save();
  ctx.font = '700 14px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#0f1419";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  const displayWidth = ctx.measureText(post.display).width;
  ctx.fillText(post.display, leftMargin, y);

  // Verified badge
  let nameEnd = leftMargin + displayWidth;
  if (post.verified) {
    ctx.fillStyle = "#1d9bf0";
    ctx.font = "14px sans-serif";
    ctx.fillText("✓", nameEnd + 4, y);
    nameEnd += 18;
  }

  ctx.font = '400 13px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#536471";
  ctx.fillText(` ${post.handle} · ${post.time}`, nameEnd, y + 1);
  ctx.restore();

  y += 24;

  // Post text (wrap)
  ctx.save();
  ctx.font = '400 15px "Noto Sans JP", sans-serif';
  ctx.fillStyle = "#0f1419";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  const lines = post.text.split("\n");
  for (const rawLine of lines) {
    const wrappedLines = wrapText(ctx, rawLine, contentWidth);
    for (const wl of wrappedLines) {
      ctx.fillText(wl, leftMargin, y);
      y += 22;
    }
  }
  ctx.restore();

  // Image (if first post)
  if (post.hasImage) {
    y += 4;
    const imgH = 180;
    ctx.save();
    // Rounded rectangle clip
    const imgX = leftMargin;
    const imgW = contentWidth;
    ctx.beginPath();
    ctx.moveTo(imgX + 12, y);
    ctx.arcTo(imgX + imgW, y, imgX + imgW, y + imgH, 12);
    ctx.arcTo(imgX + imgW, y + imgH, imgX, y + imgH, 12);
    ctx.arcTo(imgX, y + imgH, imgX, y, 12);
    ctx.arcTo(imgX, y, imgX + imgW, y, 12);
    ctx.closePath();
    ctx.clip();
    drawImageCover(ctx, img, imgX, y, imgW, imgH);
    ctx.restore();

    // Border
    ctx.save();
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(imgX + 12, y);
    ctx.arcTo(imgX + imgW, y, imgX + imgW, y + imgH, 12);
    ctx.arcTo(imgX + imgW, y + imgH, imgX, y + imgH, 12);
    ctx.arcTo(imgX, y + imgH, imgX, y, 12);
    ctx.arcTo(imgX, y, imgX + imgW, y, 12);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    y += imgH + 4;
  }

  y += 6;

  // Action bar: reply, RT, like, views, bookmark, share
  ctx.save();
  ctx.font = '400 13px "Noto Sans JP", sans-serif';
  ctx.textBaseline = "middle";
  const actions = [
    { icon: "💬", count: post.replies },
    { icon: "🔁", count: post.rts },
    { icon: "♡", count: post.likes },
    { icon: "📊", count: post.views },
  ];
  const actionSpacing = contentWidth / (actions.length + 1);
  actions.forEach((a, i) => {
    const ax = leftMargin + actionSpacing * i;
    ctx.fillStyle = "#536471";
    ctx.textAlign = "left";
    ctx.fillText(`${a.icon} ${a.count}`, ax, y);
  });

  // Bookmark and share icons
  ctx.fillStyle = "#536471";
  ctx.textAlign = "right";
  ctx.fillText("🔖  ↗", leftMargin + contentWidth, y);
  ctx.restore();

  y += 20;

  // Separator
  ctx.fillStyle = "#e5e7eb";
  ctx.fillRect(0, y, W, 1);

  return y + 1;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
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
  return lines.length ? lines : [""];
}
