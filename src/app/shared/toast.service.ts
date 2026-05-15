import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  show(message: string, type: 'success' | 'error' = 'success') {
    // نعمل عنصر div جديد في الـ HTML
    const toast = document.createElement('div');
    
    // شكل التوست بالتيلويند (أخضر للنجاح، أحمر للخطأ)
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    toast.className = `fixed top-5 right-5 z-[9999] ${bgColor} text-white px-6 py-3 rounded-lg shadow-xl text-sm font-semibold transition-all duration-300 transform translate-x-full`;
    
    // نص الرسالة
    toast.innerText = message;
    
    // نضيفه للصفحة
    document.body.appendChild(toast);

    // خطوة سحرية عشان يطلع من اليمين لفوق
    setTimeout(() => {
      toast.classList.remove('translate-x-full');
      toast.classList.add('translate-x-0');
    }, 10);

    // نخفيه بعد 2 ثانية
    setTimeout(() => {
      toast.classList.remove('translate-x-0');
      toast.classList.add('translate-x-full');
      
      // نمسحه من الصفحة خالص بعد ما تختفي
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300); 
    }, 2000);
  }

  // دالة نجاح
  success(message: string) {
    this.show(message, 'success');
  }

  // دالة خطأ
  error(message: string) {
    this.show(message, 'error');
  }
}