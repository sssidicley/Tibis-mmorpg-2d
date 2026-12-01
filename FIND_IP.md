# 🌐 ENCONTRAR SEU IP NO TERMUX

## ⚡ MÉTODO RÁPIDO (Recomendado)

Execute este comando:

```bash
bash ~/Tibis-mmorpg-2d/get-ip.sh
```

Ele mostrará algo como:
```
✅ 192.168.1.50

COPY THIS:
http://192.168.1.50:8080
```

---

## 🔍 MÉTODO MANUAL (Se o script não funcionar)

### Opção 1: ifconfig
```bash
ifconfig
```

**Procure por uma linha assim:**
```
inet 192.168.1.50  netmask 255.255.255.0
```

Seu IP é: `192.168.1.50`

---

### Opção 2: hostname
```bash
hostname -I
```

Mostrará algo assim:
```
192.168.1.50
```

Seu IP é: `192.168.1.50`

---

### Opção 3: ip addr
```bash
ip addr
```

**Procure por uma linha assim:**
```
inet 192.168.1.50/24 brd 192.168.1.255
```

Seu IP é: `192.168.1.50`

---

## ✅ DEPOIS QUE ENCONTRAR O IP

### No MESMO celular (Termux):
```
http://localhost:8080
```

### Em OUTRO dispositivo (PC, Tablet):
```
http://192.168.1.50:8080
```

(Substitua `192.168.1.50` pelo IP que você encontrou)

---

## 🚨 TROUBLESHOOTING

### "Não acho o IP"

**Verifique:**
1. ✅ Termux tem permissão de acesso à rede?
   - Settings → Apps → Termux → Permissions → Network
   
2. ✅ Ambos os dispositivos estão na MESMA rede WiFi?
   - PC e Termux devem estar no mesmo WiFi
   
3. ✅ O firewall não está bloqueando?
   - Tente desativar o firewall temporariamente

---

### "Encontrei o IP mas não consigo conectar"

**Tente:**

1. **Ver se o server está rodando:**
   ```bash
   curl http://localhost:8080
   ```

2. **Usar porta diferente:**
   ```bash
   PORT=8888 node termux-server.js
   ```
   Depois acesse: `http://192.168.1.50:8888`

3. **Verificar firewall do router:**
   - Acesse as configurações do seu WiFi
   - Verifique se porta 8080 não está bloqueada

---

## 🎯 EXEMPLO COMPLETO

**Seu Termux mostra:**
```
$ hostname -I
192.168.1.100
```

**Então:**
- 🎮 Termux: `http://localhost:8080`
- 💻 PC:    `http://192.168.1.100:8080`

---

## 📱 DICAS EXTRAS

### Ver todas as redes disponíveis
```bash
ifconfig | grep -E "inet|wlan"
```

### Testar conexão com outro PC
```bash
# No Termux
ping seu.pc.local

# Ou
ping 192.168.1.xxx
```

### Ver qual interface de rede
```bash
ip link show
```

---

**Pronto! Agora você consegue jogar! 🎮**
