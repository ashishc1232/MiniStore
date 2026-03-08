
# Application Development Flow (Step-by-Step)

The idea is:

1. Setup project
2. Show products
3. Add routing
4. Add Redux
5. Add cart
6. Improve UI
7. Add lazy loading

---

# Step 1 — Project Setup

Create project

```
npm create vite@latest mini-store
cd mini-store
npm install
```

Install dependencies

```
npm install react-router-dom
npm install @reduxjs/toolkit react-redux
npm install react-hot-toast
npm install react-icons
```

Setup Tailwind.

At this stage **run project once** to confirm it works.

---

# Step 2 — Clean Default Project

Delete unnecessary files from Vite template.

Inside **App.jsx**

Just write:

```
function App() {
  return <h1>Mini Store</h1>;
}

export default App;
```

Confirm it runs.

---

# Step 3 — Create Folder Structure

Inside **src**

```
app
features
services
components
pages
```

Create files:

```
app/store.js
features/cartSlice.js
services/productApi.js

components/Navbar.jsx
components/ProductCard.jsx
components/Loader.jsx

pages/Home.jsx
pages/ProductDetails.jsx
pages/Cart.jsx
```

Students understand **project structure early**.

---

# Step 4 — API Layer

Create API logic first.

### services/productApi.js

First write only:

```
export const fetchProducts = async () => {
  const res = await fetch("https://dummyjson.com/products?limit=100");
  const data = await res.json();
  return data.products;
};
```

Explain:

* fetch
* async/await
* API response structure

---

# Step 5 — Show Products (Basic UI)

Now create **Home page**.

### pages/Home.jsx

First write state + useEffect.

```
const [products,setProducts] = useState([]);

useEffect(()=>{
 fetchProducts().then(data=>setProducts(data))
},[])
```

Then show simple UI.

```
{products.map(p=>(
  <div key={p.id}>{p.title}</div>
))}
```

Students now see **API data rendering**.

---

# Step 6 — Create ProductCard Component

Move UI into component.

### components/ProductCard.jsx

Start with:

```
export default function ProductCard({product}){

 return(
  <div>
   <h2>{product.title}</h2>
   <p>{product.price}</p>
  </div>
 )

}
```

Then update **Home.jsx**

```
<ProductCard product={p} />
```

After it works → add Tailwind styling.

---

# Step 7 — Add Product Grid Layout

Update Home layout.

```
grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6
```

Now UI starts looking good.

---

# Step 8 — Add Routing

Install Router earlier but configure now.

### App.jsx

First add router.

```
<BrowserRouter>
 <Routes>
   <Route path="/" element={<Home />} />
 </Routes>
</BrowserRouter>
```

Check that **Home page still works**.

---

# Step 9 — Add Navbar

Create:

### components/Navbar.jsx

Basic version first.

```
<Link to="/">Home</Link>
<Link to="/cart">Cart</Link>
```

Add Navbar in **App.jsx above Routes**.

---

# Step 10 — Product Details Page

Add route.

```
/product/:id
```

In **ProductCard**

Add button:

```
<Link to={`/product/${product.id}`}>
  Details
</Link>
```

Now create **ProductDetails.jsx**

Flow:

1 fetch product by id
2 display image
3 display title and description

Now routing concept becomes clear.

---

# Step 11 — Setup Redux

Now introduce global state.

Create:

### app/store.js

```
configureStore({
 reducer:{
   cart: cartReducer
 }
})
```

Wrap app in provider.

### main.jsx

```
<Provider store={store}>
 <App/>
</Provider>
```

Explain **global state concept**.

---

# Step 12 — Cart Slice

Create:

### features/cartSlice.js

First implement only **addToCart**

```
addToCart:(state,action)=>{
 state.items.push(action.payload)
}
```

Explain **actions + reducers**.

---

# Step 13 — Add to Cart Button

Inside **ProductCard**

```
dispatch(addToCart(product))
```

Test Redux with console.

---

# Step 14 — Handle Duplicate Products

Improve reducer.

```
const item = state.items.find(i=>i.id===action.payload.id)

if(item){
 item.quantity++
}else{
 state.items.push({...action.payload,quantity:1})
}
```

Now Redux logic becomes real.

---

# Step 15 — Cart Page

Create **Cart.jsx**

Flow:

1 get cart items

```
const items = useSelector(state=>state.cart.items)
```

2 display list

3 calculate total

```
reduce()
```

Students learn **cart calculation**.

---

# Step 16 — Quantity Buttons

Add:

```
increaseQty
decreaseQty
removeFromCart
```

Now Cart page becomes interactive.

---

# Step 17 — Toast Notifications

Add notifications.

Explain **user feedback UI**.

Examples:

```
toast.success("Product added")
toast.success("Quantity increased")
toast.error("Item removed")
```

---

# Step 18 — Cart Badge

Update Navbar.

Show **total quantity**.

Use:

```
reduce()
```

Display red badge.

---

# Step 19 — Lazy Loading

Introduce **React.lazy**

Update **App.jsx**

```
const Home = lazy(()=>import("./pages/Home"))
```

Wrap routes with:

```
<Suspense fallback={<Loader/>}>
```

Explain:

Lazy loading → **code splitting**.

---

# Step 20 — Shimmer Loader

Replace text loader.

Use **animate-pulse skeleton cards**.

Explain **better loading experience**.

---

# Final Application Flow

```
main.jsx
   ↓
App.jsx
   ↓
Navbar
   ↓
Routes
   ↓
Home Page
   ↓
ProductCard
   ↓
ProductDetails
   ↓
Redux Cart
   ↓
Cart Page
```

---

# Teaching Tip (Important)

During class follow this **mental flow**:

```
API → UI → Routing → Redux → Cart Logic → UI Improvements
```

Not the other way around.

Students understand it much faster.

---


