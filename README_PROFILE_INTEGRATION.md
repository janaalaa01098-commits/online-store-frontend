# Profile & Address Integration Documentation

## نظرة عامة

تم دمج نظام البروفايل والعناوين مع الباك اند بنجاح. النظام يدعم جميع العمليات المطلوبة:

### Profile APIs
- `getMyProfile` - جلب بيانات البروفايل
- `updateProfile` - تحديث بيانات البروفايل (مع دعم رفع الصور)

### Address APIs
- `createAddress` - إنشاء عنوان جديد
- `getAddresses` - جلب جميع العناوين
- `getAddressById` - جلب عنوان محدد
- `updateAddress` - تحديث عنوان
- `deleteAddress` - حذف عنوان

## الملفات المحدثة

### 1. `src/services/api.js`
تم إضافة:
- `profileAPI` - APIs خاصة بالبروفايل
- `addressAPI` - APIs خاصة بالعناوين

### 2. `src/components/userprofile.jsx`
تم تحديث الملف ليدعم:
- تحميل البيانات من الباك اند
- حفظ التغييرات
- معالجة الأخطاء
- حالات التحميل
- رفع الصور الشخصية
- واجهة محسنة للعناوين مع labels واضحة

## الميزات المضافة

### Profile Features
- ✅ تحميل بيانات البروفايل من الباك اند
- ✅ تحديث بيانات البروفايل
- ✅ رفع صورة شخصية
- ✅ معالجة الأخطاء
- ✅ حالات التحميل

### Address Features
- ✅ إنشاء عنوان جديد
- ✅ تحرير العناوين الموجودة
- ✅ حذف العناوين
- ✅ تعيين عنوان افتراضي
- ✅ عرض رسالة عند عدم وجود عناوين
- ✅ واجهة محسنة مع labels واضحة
- ✅ عرض منظم للعناوين مع أسماء الحقول

### UI/UX Improvements
- ✅ مؤشرات التحميل
- ✅ رسائل الخطأ
- ✅ تعطيل الأزرار أثناء التحميل
- ✅ معاينة الصور قبل الرفع
- ✅ Labels واضحة لحقول العناوين
- ✅ Placeholders توضيحية باللغة العربية
- ✅ عرض منظم للعناوين مع أسماء الحقول

## كيفية الاستخدام

### 1. تحميل البيانات
```javascript
// يتم تحميل البيانات تلقائياً عند فتح الصفحة
useEffect(() => {
  loadProfile();
  loadAddresses();
}, []);
```

### 2. تحديث البروفايل
```javascript
const saveProfile = async () => {
  try {
    await profileAPI.updateProfile(profileData);
    await loadProfile(); // إعادة تحميل البيانات
    setEditMode(false);
  } catch (error) {
    // معالجة الخطأ
  }
};
```

### 3. إدارة العناوين
```javascript
// إنشاء عنوان جديد
const saveNewAddress = async () => {
  try {
    await addressAPI.createAddress(newAddress);
    await loadAddresses(); // إعادة تحميل العناوين
  } catch (error) {
    // معالجة الخطأ
  }
};

// تحديث عنوان
const saveAddress = async (addressId) => {
  try {
    await addressAPI.updateAddress(addressId, address);
    await loadAddresses();
  } catch (error) {
    // معالجة الخطأ
  }
};

// حذف عنوان
const deleteAddress = async (addressId) => {
  try {
    await addressAPI.deleteAddress(addressId);
    await loadAddresses();
  } catch (error) {
    // معالجة الخطأ
  }
};
```

## واجهة العناوين المحسنة

### حقول العناوين مع Labels واضحة:

1. **Address Name** - اسم العنوان (مطلوب)
   - مثال: المنزل، العمل، الشقة

2. **Address Line 1** - السطر الأول للعنوان (مطلوب)
   - مثال: شارع الملك فهد

3. **Address Line 2** - السطر الثاني للعنوان (اختياري)
   - مثال: برج النخيل، الطابق 5

4. **Street Address** - اسم الشارع (اختياري)
   - مثال: حي النزهة

5. **Postal Code** - الرمز البريدي (اختياري)
   - مثال: 12345

### عرض العناوين:

يتم عرض كل عنوان بطريقة منظمة تشمل:
- اسم العنوان
- نوع العنوان (افتراضي أو ثانوي)
- جميع تفاصيل العنوان مع أسماء الحقول
- أزرار التحرير والحذف

## معالجة الأخطاء

النظام يتعامل مع الأخطاء بطريقة شاملة:

```javascript
// حالة الأخطاء
const [errors, setErrors] = useState({
  profile: null,
  addresses: null,
  save: null
});

// عرض الأخطاء في الواجهة
{(errors.profile || errors.addresses || errors.save) && (
  <div className="alert alert-danger m-b-20">
    {errors.profile && <p>{errors.profile}</p>}
    {errors.addresses && <p>{errors.addresses}</p>}
    {errors.save && <p>{errors.save}</p>}
  </div>
)}
```

## حالات التحميل

النظام يعرض مؤشرات التحميل لتحسين تجربة المستخدم:

```javascript
// حالات التحميل
const [loading, setLoading] = useState({
  profile: false,
  addresses: false,
  saving: false
});

// عرض مؤشر التحميل
{loading.profile || loading.addresses ? (
  <div className="txt-center p-t-50 p-b-50">
    <i className="fa fa-spinner fa-spin" style={{fontSize: '40px', color: '#ccc'}}></i>
    <p className="stext-111 cl6 p-t-20">Loading...</p>
  </div>
) : (
  // المحتوى
)}
```

## ملاحظات مهمة

1. **Authentication**: جميع الـ APIs تتطلب authentication token
2. **Image Upload**: يدعم رفع الصور الشخصية مع معاينة فورية
3. **Form Validation**: التحقق من الحقول المطلوبة قبل الإرسال
4. **Real-time Updates**: إعادة تحميل البيانات بعد كل عملية
5. **Error Recovery**: إمكانية إعادة المحاولة عند حدوث أخطاء
6. **User-Friendly Interface**: واجهة سهلة الاستخدام مع labels واضحة
7. **Arabic Support**: دعم اللغة العربية في الـ placeholders

## التطوير المستقبلي

يمكن إضافة الميزات التالية:
- دعم البلدان والمدن من قاعدة البيانات
- تحسين معالجة الصور (ضغط، تغيير الحجم)
- إضافة تأكيد للعمليات الحساسة
- دعم العناوين المتعددة للدول المختلفة
- إضافة خريطة لاختيار الموقع
- دعم البحث في العناوين 