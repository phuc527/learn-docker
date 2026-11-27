# Learn Docker — Fullstack + DevOps

Lộ trình 27/11/2026 → Tết (6/2/2027), ~1–1.5h/ngày.

## Roadmap

| Tuần | Thời gian | Chủ đề |
|---|---|---|
| 1 | 27/11 → 6/12 | Docker basics, CLI |
| 2 | 7/12 → 13/12 | Dockerfile, layer cache, multi-stage |
| 3 | 14/12 → 20/12 | Volume, network |
| 4 | 21/12 → 27/12 | Docker Compose |
| 5 | 28/12 → 3/1 | Project 1: FE + BE + Postgres + Redis + Nginx |
| 6 | 4/1 → 10/1 | Security, tối ưu image (non-root, Trivy, secrets) |
| 7 | 11/1 → 17/1 | Registry (Docker Hub/GHCR), debug |
| 8 | 18/1 → 24/1 | CI/CD với GitHub Actions |
| 9 | 25/1 → 31/1 | Deploy VPS + HTTPS + monitoring |
| 10 | 1/2 → 6/2 | Review, chuẩn bị K8s |

## Progress

- [x] Day 1 — Image vs container, CLI cơ bản
- [ ] Day 2 — Dockerfile cơ bản
- [ ] Day 3 — CMD vs ENTRYPOINT, ARG vs ENV

---

## Day 1 — Image vs Container

- **Image**: bản mẫu read-only. **Container**: instance đang chạy của image (+ lớp ghi riêng).
- **Registry**: kho image (Docker Hub, GHCR). Image không có local → tự pull, mặc định tag `:latest`.
- `-p HOST:CONTAINER` → máy trước, container sau.
- `stop` = dừng (container còn, `start` lại được) · `rm` = xóa container · `rmi` = xóa image.
- Data trong container mất khi `rm` → cần **volume** (tuần 3).

```powershell
docker run -d --name web -p 8080:80 nginx
docker ps / docker ps -a
docker logs -f web
docker exec -it web bash
docker stop web; docker start web
docker rm -f web
docker images; docker rmi nginx
docker inspect web
```

## Day 2 — Dockerfile

Mỗi lệnh = 1 layer, được cache. Layer đổi → các layer sau build lại.

| Lệnh | Ý nghĩa |
|---|---|
| `FROM` | Image gốc |
| `WORKDIR` | Thư mục làm việc |
| `COPY` | Copy file máy → image |
| `RUN` | Chạy lúc **build** |
| `CMD` | Chạy lúc **container start** |
| `EXPOSE` | Chỉ là tài liệu, vẫn cần `-p` |
| `ENV` | Biến môi trường (override bằng `-e`) |

**Tip cache:** `COPY package*.json` → `npm install` → `COPY . .` để sửa code không phải cài lại deps.

```powershell
cd day2
docker build -t day2-api:1.0 .
docker run -d --name api -p 3000:3000 day2-api:1.0
docker run -d --name api2 -p 3001:3000 -e APP_ENV=prod day2-api:1.0
docker history day2-api:1.0
```

## Notes / lỗi gặp phải

-
