# Local Subdomain Setup

To test multi-tenant functionality locally, you need to add entries to your hosts file.

## Windows Setup

1. **Open Notepad as Administrator:**

   - Right-click on Notepad
   - Select "Run as administrator"

2. **Open the hosts file:**

   - File → Open
   - Navigate to: `C:\Windows\System32\drivers\etc\hosts`
   - Change file type to "All Files (_._)"

3. **Add these lines to the end of the file:**

   ```
   127.0.0.1 tacos.localhost
   127.0.0.1 pizza.localhost
   127.0.0.1 burgers.localhost
   127.0.0.1 localhost
   ```

4. **Save the file**

## macOS/Linux Setup

Add to `/etc/hosts`:

```bash
sudo nano /etc/hosts

# Add these lines:
127.0.0.1 tacos.localhost
127.0.0.1 pizza.localhost
127.0.0.1 burgers.localhost
127.0.0.1 localhost
```

## Testing

After setup, you should be able to access:

- http://tacos.localhost:3000 → Shows "Hello tenant tacos"
- http://pizza.localhost:3000 → Shows "Hello tenant pizza"
- http://localhost:3000 → Shows "Hello tenant localhost"
