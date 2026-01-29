# 📦 Docker & Deployment Guide

## 📋 Cấu trúc Dockerfile (Multistage Build)

### **STAGE 1: Builder** (`node:18-alpine`)

- Cài dependencies (`npm ci`)
- Build ứng dụng (`npm run build`)
- Tạo `.next` folder

### **STAGE 2: Runner** (`node:18-alpine`)

- Copy chỉ những file cần thiết từ Stage 1
- Chạy ứng dụng bằng `npm start`

## 🎯 Tối ưu hóa

### 1. **Node-Alpine**

```bash
# Thay vì: node:18 (~900MB)
# Dùng: node:18-alpine (~150MB)
```

Giảm 85% kích thước base image.

### 2. **Multistage Build**

- Stage 1 (Builder): Chứa devDependencies + build tools
- Stage 2 (Runner): Chỉ chứa production code
- **Kết quả:** Final image chỉ ~350-400MB (thay vì 1.2GB)

### 3. **npm ci thay vì npm install**

```bash
RUN npm ci --only=production
```

- Nhanh hơn và ổn định hơn
- Không tạo `package-lock.json`

### 4. **Non-root User**

```bash
USER nextjs
```

Tăng security - ứng dụng chạy với user `nextjs` (uid: 1001)

### 5. **Health Check**

```bash
HEALTHCHECK --interval=30s --timeout=10s --retries=3
```

Kiểm tra sức khỏe ứng dụng mỗi 30 giây.

## 🚀 Cách sử dụng

### **Cách 1: Dùng docker-compose (Dễ nhất)**

```bash
# Build và chạy
docker-compose up --build

# Chỉ chạy (không build lại)
docker-compose up

# Dừng
docker-compose down
```

### **Cách 2: Build Image thủ công**

```bash
# Build image
docker build -t can-bo-ssr:1.0 .

# Kiểm tra kích thước
docker images can-bo-ssr

# Chạy container
docker run -p 3000:3000 can-bo-ssr:1.0

# Với environment variable
docker run -p 3000:3000 -e NODE_ENV=production can-bo-ssr:1.0
```

### **Cách 3: Chạy với Docker CLI**

```bash
# Build + Run
docker build -t can-bo-ssr . && docker run -p 3000:3000 can-bo-ssr
```

## 📊 So sánh kích thước

| Phương pháp                   | Kích thước Image |
| ----------------------------- | ---------------- |
| Single-stage + node:18        | ~1.2 GB          |
| Single-stage + node:18-alpine | ~400 MB          |
| Multistage + node:18-alpine   | ~350 MB ✅       |

## 🔍 Kiểm tra Image

```bash
# Xem size
docker images

# Inspect layers
docker history can-bo-ssr:1.0

# Test container
docker run -it can-bo-ssr:1.0 /bin/sh
```

## 🌐 Production Deployment

### Lên Docker Hub

```bash
docker login
docker tag can-bo-ssr:1.0 username/can-bo-ssr:latest
docker push username/can-bo-ssr:latest
```

### Lên AWS ECR

```bash
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 123456789.dkr.ecr.us-east-1.amazonaws.com
docker tag can-bo-ssr:1.0 123456789.dkr.ecr.us-east-1.amazonaws.com/can-bo-ssr:latest
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/can-bo-ssr:latest
```

### Deploy lên Kubernetes

```bash
kubectl create deployment can-bo --image=can-bo-ssr:1.0
kubectl expose deployment can-bo --type=LoadBalancer --port=80 --target-port=3000
```

## ⚡ Performance Tips

1. **Sử dụng `.dockerignore`** → Giảm build context
2. **Order RUN commands** → Tận dụng layer cache
3. **Non-root user** → Tăng security
4. **Health check** → Tự động restart nếu lỗi
5. **Multi-stage build** → Giảm final image size

## 🐛 Troubleshooting

### Port đã được sử dụng

```bash
docker run -p 8000:3000 can-bo-ssr:1.0
# App chạy ở http://localhost:8000
```

### Xem logs

```bash
docker logs -f <container_id>
```

### Truy cập vào container

```bash
docker exec -it <container_id> /bin/sh
```

## 📝 File cấu trúc

```
can-bo-ssr/
├── Dockerfile         # ✅ Multistage build
├── .dockerignore      # ✅ Loại file không cần
├── docker-compose.yml # ✅ Dễ test locally
├── package.json
├── next.config.ts
├── tsconfig.json
└── app/
    ├── page.tsx
    └── ...
```

---

**👉 Tiếp theo:** Tối ưu hóa Next.js production (disable SWR, optimize images, etc.)
