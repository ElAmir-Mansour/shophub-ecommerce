import { 
  collection, 
  addDoc, 
  getDocs,
  query,
  where,
  orderBy,
  doc,
  updateDoc,
  increment
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Add review
export const addReview = async (reviewData) => {
  try {
    const docRef = await addDoc(collection(db, 'reviews'), {
      ...reviewData,
      helpful: 0,
      createdAt: new Date().toISOString()
    });
    
    return { success: true, reviewId: docRef.id };
  } catch (error) {
    console.error('Add review error:', error);
    return { success: false, error: error.message };
  }
};

// Get product reviews
export const getProductReviews = async (productId) => {
  try {
    const reviewsRef = collection(db, 'reviews');
    const q = query(
      reviewsRef,
      where('productId', '==', productId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const reviews = [];
    
    querySnapshot.forEach((doc) => {
      reviews.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: reviews };
  } catch (error) {
    console.error('Get reviews error:', error);
    return { success: false, error: error.message };
  }
};

// Mark review as helpful
export const markReviewHelpful = async (reviewId) => {
  try {
    const reviewRef = doc(db, 'reviews', reviewId);
    await updateDoc(reviewRef, {
      helpful: increment(1)
    });
    
    return { success: true };
  } catch (error) {
    console.error('Mark helpful error:', error);
    return { success: false, error: error.message };
  }
};

// Get user reviews
export const getUserReviews = async (userId) => {
  try {
    const reviewsRef = collection(db, 'reviews');
    const q = query(
      reviewsRef,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const reviews = [];
    
    querySnapshot.forEach((doc) => {
      reviews.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: reviews };
  } catch (error) {
    console.error('Get user reviews error:', error);
    return { success: false, error: error.message };
  }
};
