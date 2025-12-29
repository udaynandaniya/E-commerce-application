"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"
import {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
  setCategories,
  setCurrentPage,
  setSelectedCategory,
} from "@/lib/slices/productsSlice"
import { addToCart } from "@/lib/slices/cartSlice"
import { logout } from "@/lib/slices/authSlice"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  const router = useRouter()
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector((state) => state.auth)
  const { items, categories, loading, currentPage, totalProducts, selectedCategory } = useSelector(
    (state) => state.products,
  )
  const { totalItems } = useSelector((state) => state.cart)

  const productsPerPage = 20

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products/categories")
        const data = await response.json()
        dispatch(setCategories(data))
      } catch (error) {
        console.error("Error fetching categories:", error)
      }
    }
    fetchCategories()
  }, [dispatch])

  useEffect(() => {
    const fetchProducts = async () => {
      dispatch(fetchProductsStart())
      try {
        const skip = (currentPage - 1) * productsPerPage
        let url = ""

        if (selectedCategory === "all") {
          url = `https://dummyjson.com/products?limit=${productsPerPage}&skip=${skip}`
        } else {
          url = `https://dummyjson.com/products/category/${selectedCategory}?limit=${productsPerPage}&skip=${skip}`
        }

        const response = await fetch(url)
        const data = await response.json()
        dispatch(fetchProductsSuccess(data))
      } catch (error) {
        dispatch(fetchProductsFailure("Failed to fetch products"))
      }
    }

    fetchProducts()
  }, [dispatch, currentPage, selectedCategory])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    dispatch(logout())
    router.push("/login")
  }

  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
  }

  const handleCategoryChange = (category) => {
    dispatch(setSelectedCategory(category))
  }

  const totalPages = Math.ceil(totalProducts / productsPerPage)

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">E-commerce Store</h1>
          <div className="flex items-center gap-4">
            <Link href="/cart">
              <Button variant="outline" className="relative bg-transparent">
                Cart
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Categories</h2>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryChange("all")}
            >
              All Products
            </Button>
            {categories.map((category) => (
              <Button
                key={category.slug}
                variant={selectedCategory === category.slug ? "default" : "outline"}
                size="sm"
                onClick={() => handleCategoryChange(category.slug)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading products...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {items.map((product) => (
                <div key={product.id} className="bg-card border border-border rounded-lg p-4 flex flex-col">
                  <img
                    src={product.thumbnail || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-48 object-cover rounded-md mb-3"
                  />
                  <h3 className="font-semibold mb-2 line-clamp-2">{product.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2 flex-grow">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">${product.price}</span>
                    <Button size="sm" onClick={() => handleAddToCart(product)}>
                      Add to Cart
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => dispatch(setCurrentPage(currentPage - 1))}
              >
                Previous
              </Button>
              <span className="px-4 py-2">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => dispatch(setCurrentPage(currentPage + 1))}
              >
                Next
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
