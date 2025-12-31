# Request Demo Form - Validation Updates

## ✅ Changes Completed

### 1. Work Email Validation

**Updated Field**: Work Email (required)

**New Validation Rules**:
- ✅ Valid email format required
- ✅ **Blocked personal email domains**:
  - Gmail: `gmail.com`, `googlemail.com`
  - Yahoo: `yahoo.com`, `yahoomail.com`, `ymail.com`
  - Rediffmail: `rediffmail.com`, `rediff.com`
  - Hotmail/Outlook: `hotmail.com`, `outlook.com`, `live.com`
  - Others: `aol.com`, `mail.com`, `protonmail.com`, `icloud.com`, `me.com`
- ✅ Blocks domains that are just numbers (e.g., `user@123.com`)
- ✅ Blocks very short domain names (less than 2 characters)

**User Experience**:
- Placeholder text: `you@company.com`
- Helper text: "Please use your work email (not Gmail, Yahoo, Rediffmail, etc.)"
- Error message: "Please use your work email address (not Gmail, Yahoo, Rediffmail, etc.)"

**Examples**:
```
✅ Valid: john.doe@netcore.com, sarah@mycompany.co.in
❌ Invalid: john@gmail.com, sarah@yahoo.com, user@123.com
```

---

### 2. Indian Mobile Number Validation

**Updated Field**: Phone Number (now REQUIRED, was optional)

**New Validation Rules**:
- ✅ Exactly 10 digits required
- ✅ Must start with 6, 7, 8, or 9 (valid Indian mobile prefixes)
- ✅ Accepts spaces, hyphens, and parentheses (automatically removed during validation)
- ✅ Default country code: **+91** (read-only, pre-filled)

**User Experience**:
- Two-field layout:
  - Country code field: `+91` (read-only, grey background)
  - Phone number field: User enters 10-digit number
- Placeholder: `9876543210`
- Helper text: "Enter 10-digit Indian mobile number"
- Error message: "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9"

**Examples**:
```
✅ Valid: 9876543210, 8765432109, 7654321098, 6543210987
✅ Valid (formatted): 98765 43210, 9876-543-210
❌ Invalid: 5123456789 (starts with 5), 987654321 (only 9 digits)
```

---

## 📋 Implementation Details

### Files Modified

1. **[pages/request-demo.html](pages/request-demo.html)**
   - Updated email field with `data-validate="required|workEmail"`
   - Added helper text for work email
   - Made phone number field mandatory
   - Added two-field layout for country code + phone number
   - Added helper text for phone number

2. **[js/form.js](js/form.js)**
   - Added `workEmail` validator function
   - Added `indianMobile` validator function
   - Added corresponding error messages
   - Enhanced validation logic

### Validation Logic

#### Work Email Validator
```javascript
workEmail: (value) => {
  // 1. Check basic email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return false;

  // 2. Extract domain
  const domain = value.split('@')[1].toLowerCase();

  // 3. Check against blocked domains list
  const blockedDomains = ['gmail.com', 'yahoo.com', 'rediffmail.com', ...];
  if (blockedDomains.includes(domain)) return false;

  // 4. Reject numeric domains (e.g., 123.com)
  const domainName = domain.split('.')[0];
  if (/^\d+$/.test(domainName)) return false;

  // 5. Reject very short domains
  if (domainName.length < 2) return false;

  return true;
}
```

#### Indian Mobile Validator
```javascript
indianMobile: (value) => {
  // 1. Clean the input (remove spaces, hyphens, parentheses)
  const cleanNumber = value.replace(/[\s\-\(\)]/g, '');

  // 2. Check if exactly 10 digits
  if (!/^\d{10}$/.test(cleanNumber)) return false;

  // 3. Check if starts with 6, 7, 8, or 9
  if (!/^[6-9]/.test(cleanNumber)) return false;

  return true;
}
```

---

## 🎨 Visual Updates

### Email Field
```html
<div class="form-group">
  <label for="email" class="form-label">Work Email *</label>
  <input
    type="email"
    id="email"
    name="email"
    class="form-input"
    data-validate="required|workEmail"
    placeholder="you@company.com"
    required
  >
  <small style="color: var(--text-secondary); font-size: 0.875rem;">
    Please use your work email (not Gmail, Yahoo, Rediffmail, etc.)
  </small>
</div>
```

### Phone Number Field
```html
<div class="form-group">
  <label for="phone" class="form-label">Phone Number *</label>
  <div style="display: flex; gap: 8px;">
    <!-- Country Code (Read-only) -->
    <input
      type="text"
      id="phoneCode"
      name="phoneCode"
      class="form-input"
      value="+91"
      readonly
      style="width: 80px; background-color: var(--background-paper);"
    >
    <!-- Phone Number Input -->
    <input
      type="tel"
      id="phone"
      name="phone"
      class="form-input"
      data-validate="required|indianMobile"
      placeholder="9876543210"
      style="flex: 1;"
      required
    >
  </div>
  <small style="color: var(--text-secondary); font-size: 0.875rem;">
    Enter 10-digit Indian mobile number
  </small>
</div>
```

---

## 🧪 Testing Scenarios

### Work Email Validation

| Input | Expected Result | Reason |
|-------|----------------|--------|
| `john@netcore.com` | ✅ Valid | Work email |
| `sarah@mycompany.co.in` | ✅ Valid | Work email |
| `user@gmail.com` | ❌ Invalid | Gmail blocked |
| `test@yahoo.com` | ❌ Invalid | Yahoo blocked |
| `admin@rediffmail.com` | ❌ Invalid | Rediffmail blocked |
| `user@123.com` | ❌ Invalid | Numeric domain |
| `test@a.com` | ❌ Invalid | Domain too short |
| `invalid-email` | ❌ Invalid | Invalid format |

### Phone Number Validation

| Input | Expected Result | Reason |
|-------|----------------|--------|
| `9876543210` | ✅ Valid | Valid 10-digit number |
| `8765432109` | ✅ Valid | Starts with 8 |
| `7654321098` | ✅ Valid | Starts with 7 |
| `6543210987` | ✅ Valid | Starts with 6 |
| `98765 43210` | ✅ Valid | Spaces allowed |
| `9876-543-210` | ✅ Valid | Hyphens allowed |
| `5123456789` | ❌ Invalid | Starts with 5 |
| `987654321` | ❌ Invalid | Only 9 digits |
| `98765432100` | ❌ Invalid | 11 digits |
| `abcd123456` | ❌ Invalid | Contains letters |

---

## 🚀 User Experience Flow

### Work Email Field
1. User enters email address
2. **On blur** (when user leaves field):
   - Validation runs automatically
   - If invalid, red error message appears below field
   - Field border turns red
3. **On input** (as user types):
   - Error message clears
   - Field border returns to normal
4. **On submit**:
   - All fields validated
   - Form submission blocked if any errors
   - First error field receives focus

### Phone Number Field
1. User sees pre-filled `+91` country code (cannot edit)
2. User enters 10-digit mobile number
3. **On blur**:
   - Validation checks for exactly 10 digits
   - Validates first digit is 6, 7, 8, or 9
   - Error shown if invalid
4. User can use spaces or hyphens for readability
5. System automatically cleans input during validation

---

## 📊 Form Data Structure

When the form is submitted, the data object will include:

```javascript
{
  fullName: "John Doe",
  email: "john.doe@netcore.com",     // Must be work email
  company: "Netcore Cloud",
  jobTitle: "VP Marketing",
  industry: "saas",
  companySize: "1001-5000",
  useCase: "personalization",
  challenges: "Optional text...",
  phoneCode: "+91",                   // Always +91
  phone: "9876543210"                 // 10-digit Indian mobile
}
```

---

## 🔧 Customization Options

### To Add More Blocked Email Domains

Edit `js/form.js`, add to the `blockedDomains` array:

```javascript
const blockedDomains = [
  'gmail.com', 'googlemail.com',
  'yahoo.com', 'yahoomail.com', 'ymail.com',
  'rediffmail.com', 'rediff.com',
  // Add more domains here
  'newdomain.com',
  'anotherdomain.com'
];
```

### To Change Country Code

Edit `pages/request-demo.html`, change the value in the phoneCode field:

```html
<input
  type="text"
  id="phoneCode"
  name="phoneCode"
  class="form-input"
  value="+1"  <!-- Change this -->
  readonly
  style="width: 80px; background-color: var(--background-paper);"
>
```

Then update the validation pattern in `js/form.js` accordingly.

### To Adjust Mobile Number Length

Edit `js/form.js`, modify the `indianMobile` validator:

```javascript
indianMobile: (value) => {
  const cleanNumber = value.replace(/[\s\-\(\)]/g, '');

  // Change {10} to desired length
  if (!/^\d{10}$/.test(cleanNumber)) return false;

  // Adjust prefix pattern as needed
  if (!/^[6-9]/.test(cleanNumber)) return false;

  return true;
}
```

---

## ✅ Pre-Deployment Testing

Before going live, test these scenarios:

- [ ] Try to submit with Gmail address → Should show error
- [ ] Try to submit with Yahoo address → Should show error
- [ ] Try to submit with Rediffmail address → Should show error
- [ ] Submit with valid work email → Should pass
- [ ] Try phone number with 9 digits → Should show error
- [ ] Try phone number starting with 5 → Should show error
- [ ] Submit valid 10-digit number starting with 9 → Should pass
- [ ] Test with spaces in phone number → Should pass
- [ ] Test form submission with all valid data → Should succeed
- [ ] Test mobile responsiveness of two-column phone field

---

**✨ Form validation is complete and ready for production!**

The Request Demo form now ensures:
- Only work emails are accepted (no personal emails)
- Only valid Indian mobile numbers are accepted
- Better data quality for sales follow-up
- Clear error messages for users
- Professional user experience
