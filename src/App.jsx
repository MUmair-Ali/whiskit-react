import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import { Suspense, lazy } from "react"
import AppLayout from "./components/layout/AppLayout"
import Loader from "./components/UI/Loader"
import { RecipeProvider } from "./services/RecipeContext"


const Home = lazy(() => import("./pages/Home"))
const About = lazy(() => import("./pages/About"))
const Recipes = lazy(() => import("./pages/Recipes"))
const Contact = lazy(() => import("./pages/Contact"))
const MealDetails = lazy(() => import("./components/layout/MealDetails"))
const Error = lazy(() => import("./pages/Error"))

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<AppLayout />} errorElement={<Error />}>
      <Route index element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/recipes/:id" element={<MealDetails />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Error />} />
    </Route>
  )
)

const App = () => {
  return (
    <Suspense fallback={<Loader />}>
      <RecipeProvider>
        <RouterProvider router={router} />
      </RecipeProvider>
    </Suspense>
  )
}

export default App
