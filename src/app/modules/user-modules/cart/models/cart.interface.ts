// 1. الإنترفيس بتاع الداتا بيز (اللي json-server بي保存ه)
export interface CartItem {
  id: number;          // دا بتاع الكارت نفسه (بيتولد أوتوماتيك)
  userId: number;      // ده مهم جداً! عشان لو في أكتر من يوزر، تعرف ده كارت مين
  productId: number;   // دا أي دي المنتج
  quantity: number;    // الكمية
}

// 2. الإنترفيس بتاع الواجهة (اللي هتستخدمه في HTML عشان تطبع البيانات كويس)
export interface CartItemDetails extends CartItem {
  // هنضيف بيانات المنتج اللي جبناه من الـ Products Service
  title: string;
  price: number;
  image: string;
}