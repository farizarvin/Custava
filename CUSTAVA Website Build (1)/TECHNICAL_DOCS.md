# CUSTAVA - Technical Documentation

## 🏗️ Architecture Overview

### Tech Stack
```
Frontend Framework: React 18.3.1
Routing: React Router DOM 7.11.0
Styling: TailwindCSS 4.1.12
Animations: Framer Motion (motion 12.23.24)
Form Management: React Hook Form 7.55.0
Validation: Zod 4.3.5
UI Components: Radix UI + Custom
State Management: React Context API
Build Tool: Vite 6.3.5
TypeScript: Yes
```

### Project Structure
```
custava/
├── src/
│   ├── app/
│   │   ├── components/        # React components
│   │   │   ├── ui/           # Radix UI components
│   │   │   ├── BeforeAfterShowcase.tsx
│   │   │   ├── FeaturesSection.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── OrderForm.tsx
│   │   │   ├── ParticlesBackground.tsx
│   │   │   ├── PortfolioCarousel.tsx
│   │   │   └── PricingSection.tsx
│   │   ├── context/          # Context providers
│   │   │   ├── AuthContext.tsx
│   │   │   └── OrderContext.tsx
│   │   ├── pages/            # Route pages
│   │   │   ├── HomePage.tsx
│   │   │   ├── OrderPage.tsx
│   │   │   ├── PaymentPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── PortfolioPage.tsx
│   │   │   └── PricingPage.tsx
│   │   ├── types/            # TypeScript types
│   │   │   └── index.ts
│   │   └── App.tsx           # Root component
│   ├── styles/               # Global styles
│   │   ├── index.css
│   │   ├── theme.css
│   │   ├── tailwind.css
│   │   └── fonts.css
│   └── main.tsx              # Entry point
├── package.json
├── vite.config.ts
├── README.md
├── USER_GUIDE.md
└── TECHNICAL_DOCS.md
```

---

## 📦 Core Dependencies

### Production Dependencies
```json
{
  "motion": "^12.23.24",              // Framer Motion for animations
  "react-router-dom": "^7.11.0",      // Routing
  "react-hook-form": "7.55.0",        // Form management
  "@hookform/resolvers": "^5.2.2",    // Form validation resolvers
  "zod": "^4.3.5",                    // Schema validation
  "swiper": "^12.0.3",                // Carousel
  "lucide-react": "0.487.0",          // Icons
  "sonner": "2.0.3",                  // Toast notifications
  "@radix-ui/*": "various",           // Accessible UI primitives
  "clsx": "2.1.1",                    // Conditional classes
  "tailwind-merge": "3.2.0"           // Merge Tailwind classes
}
```

### Dev Dependencies
```json
{
  "@tailwindcss/vite": "4.1.12",
  "@vitejs/plugin-react": "4.7.0",
  "tailwindcss": "4.1.12",
  "vite": "6.3.5"
}
```

---

## 🎨 Design System

### Color Palette
```css
/* Smoky Minimalist Theme */
--color-background: #FFFFFF;      /* Pure white */
--color-text: #000000;            /* Pure black */
--color-gray-light: #D1D5DB;      /* Smoky light */
--color-gray-medium: #9CA3AF;     /* Smoky medium */
--color-gray-dark: #6B7280;       /* Smoky dark */

/* Gradients */
background: linear-gradient(to bottom, #F9FAFB, #FFFFFF);
background: linear-gradient(to br, #F9FAFB, #FFFFFF);
```

### Typography
Defined in `/src/styles/theme.css`:
- Default font sizes and weights per element
- Custom line-heights
- Do NOT override with Tailwind unless explicitly needed

### Shadows
```css
shadow-lg shadow-black/5    /* Smoky shadow for cards */
shadow-xl shadow-black/10   /* Hover state */
shadow-2xl shadow-black/20  /* Emphasized */
```

### Components
```tsx
// Button
<Button className="bg-black text-white hover:bg-gray-800">
  Label
</Button>

// Card
<Card className="border-gray-200 shadow-lg shadow-black/5">
  <CardHeader>...</CardHeader>
  <CardContent>...</CardContent>
</Card>

// Badge
<Badge className="bg-gray-100 text-gray-800">
  Label
</Badge>
```

---

## 🔐 Authentication System

### Implementation
Located in `/src/app/context/AuthContext.tsx`

**Features:**
- Mock authentication (LocalStorage-based)
- Email/Password login
- Google OAuth simulation
- Registration
- Profile updates
- Auto session persistence

### Usage
```tsx
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, login, logout, register } = useAuth();
  
  // Login
  await login('email@example.com', 'password');
  
  // Register
  await register('Name', 'email@example.com', 'password');
  
  // Logout
  logout();
  
  // Access user
  if (user) {
    console.log(user.name, user.role);
  }
}
```

### User Type
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  robloxUsername?: string;
  avatarGender?: 'male' | 'female';
  role: 'user' | 'admin';
}
```

### Role-Based Access
```tsx
// Admin check
if (user?.role === 'admin') {
  // Show admin dashboard
}

// Logged in check
if (user) {
  // Show user features
}
```

---

## 📝 Order Management System

### Implementation
Located in `/src/app/context/OrderContext.tsx`

**Features:**
- In-memory order storage
- LocalStorage persistence
- CRUD operations
- Mock data for demo

### Usage
```tsx
import { useOrders } from '../context/OrderContext';

function MyComponent() {
  const { 
    orders, 
    addOrder, 
    updateOrder, 
    getOrderById,
    getUserOrders,
    getAllOrders 
  } = useOrders();
  
  // Create order
  const newOrder = await addOrder({
    userId: user.id,
    category: 'design',
    theme: 'Cyberpunk',
    // ... other fields
  });
  
  // Update order
  await updateOrder(orderId, {
    status: 'completed',
    rating: 5
  });
  
  // Get user orders
  const myOrders = getUserOrders(userId);
  
  // Admin: Get all orders
  const allOrders = getAllOrders();
}
```

### Order Type
```typescript
interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  robloxUsername: string;
  category: 'design' | 'terima-beres';
  
  // Design details
  theme: string;
  dominantColor: string;
  gender: 'male' | 'female';
  referenceImages?: string[];
  additionalNotes?: string;
  
  // Budget
  budgetConstraint?: number;      // For 'design'
  itemBudget?: number;            // For 'terima-beres'
  totalPayment?: number;          // For 'terima-beres'
  
  // Payment
  serviceFee: number;
  paymentStatus: 'unpaid' | 'paid';
  status: OrderStatus;
  
  // Results
  previewImage?: string;
  items?: OrderItem[];
  totalItemPrice?: number;
  remainingRobux?: number;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  rating?: number;
  review?: string;
}

type OrderStatus = 
  | 'pending' 
  | 'payment-pending' 
  | 'in-progress' 
  | 'preview-ready' 
  | 'completed' 
  | 'cancelled';

interface OrderItem {
  name: string;
  price: number;
  link: string;
}
```

---

## 🚦 Routing

### Routes Configuration
```tsx
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/order" element={<OrderPage />} />
  <Route path="/portfolio" element={<PortfolioPage />} />
  <Route path="/pricing" element={<PricingPage />} />
  <Route path="/dashboard" element={<DashboardPage />} />
  <Route path="/payment/:orderId" element={<PaymentPage />} />
  <Route path="/login" element={<LoginPage />} />
</Routes>
```

### Navigation
```tsx
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// Navigate to route
navigate('/order');

// Navigate with state
navigate('/payment/123', { state: { orderId: '123' } });

// Go back
navigate(-1);
```

### URL Parameters
```tsx
import { useParams } from 'react-router-dom';

function PaymentPage() {
  const { orderId } = useParams();
  // Use orderId
}
```

---

## 📋 Form Management

### React Hook Form + Zod

**Example: Order Form**
```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// Schema
const orderSchema = z.object({
  robloxUsername: z.string().min(3),
  theme: z.string().min(3),
  budgetConstraint: z.number().min(50).max(10000).optional()
});

type FormData = z.infer<typeof orderSchema>;

// Component
function OrderForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(orderSchema)
  });
  
  const onSubmit = (data: FormData) => {
    console.log(data);
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register('robloxUsername')} />
      {errors.robloxUsername && (
        <p>{errors.robloxUsername.message}</p>
      )}
      
      <button type="submit">Submit</button>
    </form>
  );
}
```

### Custom Validation
```tsx
const schema = z.object({
  category: z.enum(['design', 'terima-beres']),
  budgetConstraint: z.number().optional(),
  itemBudget: z.number().optional()
}).refine((data) => {
  // Custom validation logic
  if (data.category === 'design' && !data.budgetConstraint) {
    return false;
  }
  return true;
}, {
  message: 'Budget constraint required for design category'
});
```

---

## 🎭 Animation System

### Framer Motion (motion/react)

**Page Transitions**
```tsx
import { motion } from 'motion/react';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

**Hover Effects**
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>
```

**Stagger Children**
```tsx
<motion.div
  variants={{
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }}
  initial="hidden"
  animate="show"
>
  {items.map(item => (
    <motion.div
      key={item.id}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
      }}
    >
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

**Particles Background**
Custom implementation in `ParticlesBackground.tsx`

---

## 🎠 Carousel (Swiper.js)

**Usage in PortfolioCarousel.tsx**
```tsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

<Swiper
  modules={[Navigation, Pagination, Autoplay]}
  spaceBetween={30}
  slidesPerView={1}
  navigation
  pagination={{ clickable: true }}
  autoplay={{ delay: 3000 }}
  breakpoints={{
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  }}
>
  {items.map(item => (
    <SwiperSlide key={item.id}>
      {/* Content */}
    </SwiperSlide>
  ))}
</Swiper>
```

---

## 🔔 Notifications (Sonner)

**Setup in App.tsx**
```tsx
import { Toaster } from './components/ui/sonner';

<Toaster />
```

**Usage**
```tsx
import { toast } from 'sonner';

// Success
toast.success('Order created successfully!');

// Error
toast.error('Payment failed. Please try again.');

// Info
toast.info('Processing your request...');

// Loading
toast.loading('Creating order...', { id: 'order-create' });
// Later dismiss
toast.dismiss('order-create');
```

---

## 🎯 State Management Pattern

### Context API Structure

**AuthContext** - Authentication state
- User session
- Login/logout functions
- Profile management

**OrderContext** - Order management
- Orders array
- CRUD operations
- Filter/search functions

### Provider Nesting
```tsx
<AuthProvider>
  <OrderProvider>
    <App />
  </OrderProvider>
</AuthProvider>
```

### Context Consumer Pattern
```tsx
// 1. Create context
const MyContext = createContext<MyContextType | undefined>(undefined);

// 2. Provider component
export function MyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(...);
  
  return (
    <MyContext.Provider value={{ state, setState }}>
      {children}
    </MyContext.Provider>
  );
}

// 3. Custom hook
export function useMyContext() {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error('useMyContext must be used within MyProvider');
  }
  return context;
}
```

---

## 🔄 Data Flow

### Order Creation Flow
```
User Input (OrderPage)
  ↓
Form Validation (Zod)
  ↓
Submit → addOrder() (OrderContext)
  ↓
Create Order Object
  ↓
Save to State + LocalStorage
  ↓
Navigate to Payment (/payment/:orderId)
  ↓
Payment Simulation
  ↓
Update Order Status
  ↓
Navigate to Dashboard
```

### Authentication Flow
```
Login Form (LoginPage)
  ↓
Validate Credentials
  ↓
Create User Session
  ↓
Save to State + LocalStorage
  ↓
Navigate to Dashboard
```

---

## 💾 Data Persistence

### LocalStorage Strategy

**Keys:**
- `custava_user`: Current user session
- `custava_orders`: All orders array

**Implementation:**
```tsx
// Save
localStorage.setItem('custava_user', JSON.stringify(user));

// Load
const stored = localStorage.getItem('custava_user');
if (stored) {
  const user = JSON.parse(stored);
}

// Remove
localStorage.removeItem('custava_user');
```

**Limitations:**
- Data lost on browser clear
- Not shared across devices
- No real-time sync
- Security: Anyone with access to browser can read

**For Production:**
Use Supabase, Firebase, or custom backend for:
- Persistent database
- Multi-device sync
- Real-time updates
- Secure authentication
- File uploads
- Payment webhooks

---

## 🧪 Testing Strategy (Future)

### Unit Tests
```bash
npm install --save-dev vitest @testing-library/react
```

**Test Components:**
```tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
```

### Integration Tests
- Form submissions
- Navigation flows
- Context interactions

### E2E Tests (Playwright/Cypress)
- User registration flow
- Order creation flow
- Payment simulation

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Output: `/dist` directory

### Environment Variables
Create `.env`:
```env
VITE_API_URL=https://api.custava.com
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

Access in code:
```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

### Hosting Options
- **Vercel**: Zero-config deployment
- **Netlify**: Drag & drop deployment
- **Cloudflare Pages**: Fast CDN
- **Firebase Hosting**: Google ecosystem

### Deployment Checklist
- [ ] Build passes (`npm run build`)
- [ ] Environment variables set
- [ ] API endpoints configured
- [ ] Error tracking (Sentry)
- [ ] Analytics (Google Analytics)
- [ ] SEO meta tags
- [ ] OpenGraph tags
- [ ] Favicon & PWA icons

---

## 🔧 Development Workflow

### Start Dev Server
```bash
npm run dev
```

### Code Organization
1. **Components**: Reusable UI pieces
2. **Pages**: Route-level components
3. **Context**: Global state
4. **Types**: TypeScript definitions
5. **Utils**: Helper functions (if needed)

### Naming Conventions
- **Components**: PascalCase (`OrderForm.tsx`)
- **Functions**: camelCase (`handleSubmit`)
- **Constants**: UPPER_SNAKE_CASE (`API_URL`)
- **Types**: PascalCase (`Order`, `User`)

### Git Workflow
```bash
# Feature branch
git checkout -b feature/order-tracking

# Commit
git commit -m "feat: add order tracking to dashboard"

# Push
git push origin feature/order-tracking
```

### Commit Message Convention
```
feat: new feature
fix: bug fix
docs: documentation
style: formatting
refactor: code restructuring
test: add tests
chore: maintenance
```

---

## 🐛 Debugging

### React DevTools
- Component tree inspection
- Props & state debugging
- Performance profiling

### Console Debugging
```tsx
// Log component renders
useEffect(() => {
  console.log('Component rendered', { props, state });
});

// Debug form values
const watchedValues = watch();
console.log('Form values:', watchedValues);
```

### Common Issues

**1. "Cannot read property of undefined"**
- Add optional chaining: `user?.name`
- Add null checks: `if (user) { ... }`

**2. "Hook called conditionally"**
- Always call hooks at top level
- Never inside conditionals/loops

**3. "LocalStorage not updating"**
- Check JSON.stringify/parse
- Verify key names match
- Clear browser cache

---

## 📚 Resources

### Documentation
- [React](https://react.dev)
- [React Router](https://reactrouter.com)
- [Framer Motion](https://www.framer.com/motion/)
- [React Hook Form](https://react-hook-form.com)
- [Zod](https://zod.dev)
- [TailwindCSS](https://tailwindcss.com)
- [Radix UI](https://www.radix-ui.com)

### Learning
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [React Patterns](https://reactpatterns.com)

---

## 🔮 Production Migration Path

### Phase 1: Backend Setup
1. Setup Supabase project
2. Create tables:
   - `users`
   - `orders`
   - `order_items`
   - `reviews`
3. Setup Row Level Security (RLS)
4. Configure authentication

### Phase 2: Integration
1. Replace AuthContext with Supabase Auth
2. Replace OrderContext with Supabase queries
3. Add image upload (Supabase Storage)
4. Implement real-time subscriptions

### Phase 3: Payment Gateway
1. Integrate Midtrans/Xendit
2. Setup webhooks
3. Handle payment callbacks
4. Add payment status tracking

### Phase 4: Advanced Features
1. Email notifications (SendGrid/Resend)
2. WhatsApp Business API integration
3. Admin dashboard enhancements
4. Analytics & reporting

---

**Happy Coding! 🚀**

*CUSTAVA Development Team*
