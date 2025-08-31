# 🎯 Container Quick Reference

## **ALWAYS REFERENCE THIS BEFORE CREATING NEW COMPONENTS!**

### **📱 Available Container Classes:**

| Class | Use Case | Example |
|-------|----------|---------|
| `.container-content` | **Standard content** (most common) | `<div className="container-content py-16">` |
| `.container-content-wide` | **Spacious layouts** | `<div className="container-content-wide py-16">` |
| `.container-content-narrow` | **Focused content** | `<div className="container-content-narrow py-16">` |
| `.container-full` | **Full width with padding** | `<div className="container-full py-16">` |
| `.container-full-bleed` | **Full viewport width** | `<div className="container-full-bleed bg-gray-100">` |

### **✅ DO THIS:**
```tsx
<section className="bg-gray-100">
  <div className="container-content py-16">
    <h2>Your Content</h2>
    <p>This will align perfectly with header</p>
  </div>
</section>
```

### **❌ DON'T DO THIS:**
```tsx
<section className="bg-gray-100">
  <div className="max-w-7xl mx-auto px-6 py-16">
    <h2>Your Content</h2>
    <p>This breaks the consistency!</p>
  </div>
</section>
```

### **🔍 Where to Find More Details:**
- **Full Guidelines:** `tailwind.config.js` (bottom of file)
- **Implementation Examples:** `CONTAINER_ALIGNMENT_FIXES.md`
- **CSS Definitions:** `src/app/globals.css`

---

**Remember:** Using these container classes ensures your new components will automatically align perfectly with the header and maintain visual consistency across your entire application! 🎯✨
