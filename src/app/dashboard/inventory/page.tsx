import { getProducts } from '@/app/actions/inventory'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Package, Tag, TrendingUp, AlertCircle } from 'lucide-react'
import { Search } from '@/components/ui/search'
import { AddProductDialog } from '@/components/inventory/add-product-dialog'
import { EditProductDialog } from '@/components/inventory/edit-product-dialog'
import { DeleteProductButton } from '@/components/inventory/delete-product-button'

export default async function InventoryPage({
    searchParams,
}: {
    searchParams?: Promise<{ query?: string }>
}) {
    const params = await searchParams
    const query = params?.query || ''
    const { data: products } = await getProducts(query)

    return (
        <div className="space-y-8 pb-8">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight gradient-text mb-2">Inventory</h1>
                    <p className="text-slate-600">Manage your products and stock levels</p>
                </div>
                <AddProductDialog />
            </div>

            {/* Search Bar */}
            <div className="glass-effect p-4 rounded-xl border-none shadow-md">
                <Search placeholder="Search products by name or category..." />
            </div>

            {/* Inventory Stats */}
            <div className="grid gap-6 md:grid-cols-3">
                <Card className="glass-effect border-none shadow-lg card-hover">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-600">Total Products</p>
                                <p className="text-3xl font-bold text-slate-900 mt-2">{products?.length || 0}</p>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl">
                                <Package className="h-6 w-6 text-white" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-effect border-none shadow-lg card-hover">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-600">Low Stock Items</p>
                                <p className="text-3xl font-bold text-orange-600 mt-2">
                                    {products?.filter(p => p.stockQuantity < p.reorderLevel).length || 0}
                                </p>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
                                <AlertCircle className="h-6 w-6 text-white" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-effect border-none shadow-lg card-hover">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-600">Total Value</p>
                                <p className="text-3xl font-bold text-green-600 mt-2">
                                    ₹{products?.reduce((sum, p) => sum + (p.unitPrice * p.stockQuantity), 0).toLocaleString('en-IN') || 0}
                                </p>
                            </div>
                            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                                <TrendingUp className="h-6 w-6 text-white" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Products Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products?.map((product) => (
                    <Card key={product.id} className="glass-effect border-none shadow-lg relative group card-hover overflow-hidden">
                        {/* Stock Level Indicator */}
                        <div className={`absolute top-0 left-0 right-0 h-1 ${
                            product.stockQuantity < product.reorderLevel 
                                ? 'bg-gradient-to-r from-red-500 to-orange-500' 
                                : 'bg-gradient-to-r from-green-500 to-emerald-500'
                        }`} />
                        
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                            <div className="flex items-center gap-2">
                                <div className="p-2 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg">
                                    <Tag className="h-4 w-4 text-indigo-600" />
                                </div>
                                <CardTitle className="text-sm font-semibold text-slate-700">
                                    {product.category}
                                </CardTitle>
                            </div>
                        </CardHeader>
                        
                        <CardContent>
                            <div className="space-y-4">
                                {/* Product Name */}
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 truncate" title={product.name}>
                                        {product.name}
                                    </h3>
                                </div>

                                {/* Price and Stock */}
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-xs text-slate-500">Unit Price</p>
                                        <p className="text-lg font-bold text-indigo-600">₹{product.unitPrice}</p>
                                    </div>
                                    <Badge 
                                        className={`${
                                            product.stockQuantity < product.reorderLevel 
                                                ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white' 
                                                : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                                        } border-none shadow-md`}
                                    >
                                        {product.stockQuantity} Left
                                    </Badge>
                                </div>

                                {/* Reorder Level */}
                                <div className="pt-3 border-t border-slate-200">
                                    <div className="flex items-center justify-between text-xs text-slate-500">
                                        <span>Reorder at:</span>
                                        <span className="font-semibold">{product.reorderLevel} units</span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="pt-3 border-t border-slate-200 flex justify-end gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                                    <EditProductDialog product={product} />
                                    <DeleteProductButton id={product.id} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                
                {products?.length === 0 && (
                    <div className="col-span-full">
                        <Card className="glass-effect border-none shadow-lg">
                            <CardContent className="p-12">
                                <div className="text-center">
                                    <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-slate-700 mb-2">No products found</h3>
                                    <p className="text-slate-500">Try adjusting your search or add a new product to get started.</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    )
}
