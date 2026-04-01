# Proje Yönetim Paneli

## Genel Bakış
Takımların görevlerini yönetebileceği, kanban board ve tablo görünümüyle çalışabileceği bir proje yönetim uygulaması. (Jira/Linear benzeri)

---

## Veritabanı Modelleri (Prisma)

### User
- id, name, email, avatar, role (ADMIN | MEMBER | VIEWER)
- İlişkiler: projeler, atanan görevler, yorumlar

### Project
- id, name, description, slug, color, createdAt, updatedAt
- İlişkiler: üyeler, görevler, etiketler

### ProjectMember
- id, projectId, userId, role (OWNER | ADMIN | MEMBER)
- Bir kullanıcının bir projedeki rolünü belirler

### Task
- id, title, description, status, priority, order, dueDate, createdAt, updatedAt
- status: BACKLOG | TODO | IN_PROGRESS | IN_REVIEW | DONE
- priority: LOW | MEDIUM | HIGH | URGENT
- İlişkiler: project, assignee (User), creator (User), labels, comments

### Label
- id, name, color, projectId
- İlişkiler: görevler (many-to-many)

### Comment
- id, content, createdAt, updatedAt
- İlişkiler: task, author (User)

---

## Sayfa Yapısı (App Router)

```
app/
├── (auth)/
│   ├── login/page.tsx
│   └── register/page.tsx
├── (dashboard)/
│   ├── layout.tsx              → Sidebar + Header
│   ├── page.tsx                → Ana dashboard
│   └── projects/
│       ├── page.tsx            → Proje listesi
│       ├── new/page.tsx        → Yeni proje oluştur
│       └── [slug]/
│           ├── layout.tsx      → Proje layout (tab navigasyonu)
│           ├── page.tsx        → Kanban Board görünümü
│           ├── table/page.tsx  → AG Grid tablo görünümü
│           ├── settings/page.tsx → Proje ayarları
│           └── tasks/
│               └── [taskId]/page.tsx → Görev detay (modal veya sayfa)
└── api/
    └── [...] → Better Auth + tRPC veya Route Handlers
```

---

## Özellikler

### 1. Kimlik Doğrulama (Better Auth)
- [x] Email/şifre ile kayıt
- [ ] Email/şifre ile giriş
- [ ] Oturum yönetimi
- [ ] Korumalı route'lar (middleware)
- [ ] Profil sayfası (isim, avatar güncelleme)

### 2. Dashboard
- [ ] Kullanıcıya atanmış görevlerin özeti
- [ ] Son aktiviteler listesi
- [ ] Proje bazlı görev istatistikleri (toplam, tamamlanan, bekleyen)
- [ ] Yaklaşan deadline'lar

### 3. Proje Yönetimi
- [ ] Proje oluşturma formu (React Hook Form + Zod)
  - Proje adı (zorunlu, min 3 karakter)
  - Açıklama (opsiyonel)
  - Renk seçimi
- [ ] Proje listesi kartları
- [ ] Proje düzenleme
- [ ] Proje silme (sadece OWNER)
- [ ] Projeye üye ekleme/çıkarma
- [ ] Üye rolü değiştirme

### 4. Kanban Board
- [ ] Sütunlar: Backlog, To Do, In Progress, In Review, Done
- [ ] Görev kartları (başlık, atanan kişi avatarı, öncelik rengi, etiketler)
- [ ] Sürükle-bırak ile görev taşıma (dnd-kit veya @hello-pangea/dnd)
- [ ] Sürükle-bırak sonrası sıralama (order) güncelleme
- [ ] Zustand ile board state yönetimi
- [ ] Optimistic update (TanStack Query)

### 5. Tablo Görünümü (AG Grid Enterprise)
- [ ] Tüm görevlerin tablo halinde listelenmesi
- [ ] Sütunlar: Başlık, Durum, Öncelik, Atanan Kişi, Etiketler, Tarih
- [ ] Satır içi düzenleme (inline editing)
- [ ] Sütun filtreleme ve sıralama
- [ ] Gruplama (status veya priority'ye göre)
- [ ] Toplu seçim ve toplu durum değiştirme
- [ ] CSV/Excel export

### 6. Görev İşlemleri
- [ ] Görev oluşturma formu (React Hook Form + Zod)
  - Başlık (zorunlu)
  - Açıklama (opsiyonel, textarea)
  - Durum seçimi (select)
  - Öncelik seçimi (select)
  - Atanan kişi (combobox)
  - Etiketler (multi-select)
  - Bitiş tarihi (date picker)
- [ ] Görev detay görünümü (modal veya ayrı sayfa)
- [ ] Görev düzenleme
- [ ] Görev silme
- [ ] Görev durumu hızlı değiştirme (dropdown)

### 7. Yorum Sistemi
- [ ] Görev detayında yorum listesi
- [ ] Yorum ekleme (textarea + gönder butonu)
- [ ] Yorum düzenleme (kendi yorumlarını)
- [ ] Yorum silme
- [ ] Yorum tarihi gösterimi (date-fns ile "2 saat önce" formatı)

### 8. Etiket Yönetimi
- [ ] Proje bazlı etiket oluşturma (isim + renk)
- [ ] Etiket düzenleme/silme
- [ ] Görevlere etiket atama/çıkarma

### 9. Bildirimler (Sonner)
- [ ] Görev oluşturuldu toast
- [ ] Görev durumu değişti toast
- [ ] Görev silindi toast
- [ ] Hata durumlarında error toast
- [ ] Başarılı işlemlerde success toast

### 10. Tema (next-themes)
- [ ] Light / Dark / System tema seçimi
- [ ] Tema toggle butonu (header'da)
- [ ] Tüm bileşenlerde tema desteği

---

## UI Bileşenleri (shadcn/ui + Radix UI)

### Layout
- **Sidebar** → Proje listesi, navigasyon linkleri
- **Header** → Breadcrumb, arama, tema toggle, kullanıcı menüsü
- **PageHeader** → Sayfa başlığı + aksiyon butonları

### Ortak Bileşenler
- Button, Input, Textarea, Select, Label
- Dialog (görev oluşturma/düzenleme modal)
- DropdownMenu (görev aksiyonları, kullanıcı menüsü)
- Command (combobox, arama)
- Popover (date picker, renk seçici)
- Badge (etiketler, öncelik, durum)
- Avatar (kullanıcı avatarları)
- Card (proje kartları, dashboard kartları)
- Separator, Skeleton, Tooltip

---

## State Yönetimi

### Zustand Store'ları
```
stores/
├── use-board-store.ts    → Kanban sütunları, sürükle-bırak state
├── use-sidebar-store.ts  → Sidebar açık/kapalı durumu
└── use-filter-store.ts   → Aktif filtreler (durum, öncelik, atanan kişi)
```

### TanStack Query
- `useProjects()` → Proje listesi
- `useProject(slug)` → Tekil proje
- `useTasks(projectId, filters)` → Görev listesi (filtreli)
- `useTask(taskId)` → Tekil görev detay
- `useComments(taskId)` → Yorum listesi
- `useMembers(projectId)` → Proje üyeleri
- Mutation hook'ları: `useCreateTask`, `useUpdateTask`, `useDeleteTask`, vb.

---

## API Route'ları (Route Handlers)

```
POST   /api/projects             → Proje oluştur
GET    /api/projects             → Projeleri listele
GET    /api/projects/:slug       → Proje detay
PATCH  /api/projects/:slug       → Proje güncelle
DELETE /api/projects/:slug       → Proje sil

POST   /api/projects/:slug/tasks      → Görev oluştur
GET    /api/projects/:slug/tasks      → Görevleri listele
PATCH  /api/tasks/:taskId             → Görev güncelle
DELETE /api/tasks/:taskId             → Görev sil
PATCH  /api/tasks/:taskId/status      → Durum güncelle
PATCH  /api/tasks/reorder             → Sıralama güncelle (sürükle-bırak)

POST   /api/tasks/:taskId/comments    → Yorum ekle
GET    /api/tasks/:taskId/comments    → Yorumları listele
PATCH  /api/comments/:commentId       → Yorum güncelle
DELETE /api/comments/:commentId       → Yorum sil

POST   /api/projects/:slug/labels     → Etiket oluştur
GET    /api/projects/:slug/labels     → Etiketleri listele
PATCH  /api/labels/:labelId           → Etiket güncelle
DELETE /api/labels/:labelId           → Etiket sil

POST   /api/projects/:slug/members    → Üye ekle
DELETE /api/projects/:slug/members/:userId → Üye çıkar
PATCH  /api/projects/:slug/members/:userId → Üye rolü güncelle
```

---

## Geliştirme Sırası

### Faz 1 — Temel Altyapı
1. Prisma şeması oluştur ve migrate et
2. Better Auth kurulumu (kayıt, giriş, oturum)
3. Dashboard layout (sidebar, header)
4. next-themes entegrasyonu
5. Korumalı route middleware

### Faz 2 — Proje CRUD
6. Proje oluşturma formu + API
7. Proje listesi sayfası
8. Proje detay sayfası (boş shell)
9. Proje düzenleme/silme

### Faz 3 — Görev Sistemi
10. Görev oluşturma formu + API
11. Kanban Board görünümü
12. Sürükle-bırak işlevselliği
13. Görev detay modal/sayfa
14. Görev düzenleme/silme

### Faz 4 — Tablo ve Gelişmiş Özellikler
15. AG Grid tablo görünümü
16. Satır içi düzenleme
17. Filtreleme ve gruplama
18. Export (CSV/Excel)

### Faz 5 — Sosyal Özellikler
19. Yorum sistemi
20. Etiket yönetimi
21. Üye yönetimi
22. Dashboard istatistikleri

### Faz 6 — Cilalama
23. Loading skeleton'ları
24. Error boundary'leri
25. Boş state tasarımları
26. Responsive tasarım
27. Klavye kısayolları (opsiyonel)
