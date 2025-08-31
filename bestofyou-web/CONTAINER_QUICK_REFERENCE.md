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

### **🎯 NEW: Container Classes with Built-in Vertical Spacing:**

| Class | Vertical Spacing | Use Case |
|-------|------------------|----------|
| `.container-content-y-8` | `py-8` (32px) | **Compact sections** |
| `.container-content-y-12` | `py-12` (48px) | **Medium sections** |
| `.container-content-y-16` | `py-16` (64px) | **Standard sections** |
| `.container-content-y-20` | `py-20` (80px) | **Large sections** |
| `.container-content-y-24` | `py-24` (96px) | **Extra large sections** |

### **✅ DO THIS (Clean Approach):**
```tsx
// ✅ GOOD - Using container with built-in spacing
<section className="container-content-y-16 bg-gray-100">
  <h2>Your Content</h2>
  <p>This will align perfectly with header</p>
</section>

// ✅ ALSO GOOD - Using container-content with custom spacing
<section className="bg-gray-100">
  <div className="container-content py-16">
    <h2>Your Content</h2>
    <p>This will align perfectly with header</p>
  </div>
</section>
```

### **❌ DON'T DO THIS:**
```tsx
// ❌ AVOID - Old inconsistent approach
<section className="bg-gray-100">
  <div className="max-w-7xl mx-auto px-6 py-16">
    <h2>Your Content</h2>
    <p>This breaks the consistency!</p>
  </div>
</section>
```

### **🚀 Best Practices:**

1. **Use `.container-content-y-*` classes** when you want built-in vertical spacing
2. **Use `.container-content`** when you need custom vertical spacing
3. **Apply classes directly to `<section>`** when possible to eliminate unnecessary divs
4. **Choose spacing based on content hierarchy:**
   - `y-8`: Headers, compact sections
   - `y-12`: Medium content sections
   - `y-16`: Standard content sections (most common)
   - `y-20`: Large content sections
   - `y-24`: Hero sections, major content blocks

### **🔍 Where to Find More Details:**
- **Full Guidelines:** `tailwind.config.js` (bottom of file)
- **Implementation Examples:** `CONTAINER_ALIGNMENT_FIXES.md`
- **CSS Definitions:** `src/app/globals.css`

---

**Remember:** Using these container classes ensures your new components will automatically align perfectly with the header and maintain visual consistency across your entire application! 🎯✨
