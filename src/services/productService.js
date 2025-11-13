import { 
  collection, 
  getDocs, 
  doc, 
  getDoc, 
  addDoc, 
  updateDoc,
  query,
  where,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Get all products
export const getAllProducts = async () => {
  try {
    const productsRef = collection(db, 'products');
    const querySnapshot = await getDocs(productsRef);
    const products = [];
    
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: products };
  } catch (error) {
    console.error('Get products error:', error);
    return { success: false, error: error.message };
  }
};

// Get product by ID
export const getProductById = async (productId) => {
  try {
    const productDoc = await getDoc(doc(db, 'products', productId));
    
    if (productDoc.exists()) {
      return { success: true, data: { id: productDoc.id, ...productDoc.data() } };
    }
    
    return { success: false, error: 'Product not found' };
  } catch (error) {
    console.error('Get product error:', error);
    return { success: false, error: error.message };
  }
};

// Get products by category
export const getProductsByCategory = async (category) => {
  try {
    const productsRef = collection(db, 'products');
    const q = query(productsRef, where('category', '==', category));
    const querySnapshot = await getDocs(q);
    const products = [];
    
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: products };
  } catch (error) {
    console.error('Get products by category error:', error);
    return { success: false, error: error.message };
  }
};

// Search products
export const searchProducts = async (searchTerm) => {
  try {
    const productsRef = collection(db, 'products');
    const querySnapshot = await getDocs(productsRef);
    const products = [];
    
    querySnapshot.forEach((doc) => {
      const product = { id: doc.id, ...doc.data() };
      const nameMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const descMatch = product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const categoryMatch = product.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (nameMatch || descMatch || categoryMatch) {
        products.push(product);
      }
    });
    
    return { success: true, data: products };
  } catch (error) {
    console.error('Search products error:', error);
    return { success: false, error: error.message };
  }
};

// Add product (admin only)
export const addProduct = async (productData) => {
  try {
    const docRef = await addDoc(collection(db, 'products'), {
      ...productData,
      createdAt: new Date().toISOString()
    });
    
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Add product error:', error);
    return { success: false, error: error.message };
  }
};

// Update product stock
export const updateProductStock = async (productId, newStock) => {
  try {
    const productRef = doc(db, 'products', productId);
    await updateDoc(productRef, { stock: newStock });
    
    return { success: true };
  } catch (error) {
    console.error('Update stock error:', error);
    return { success: false, error: error.message };
  }
};
