const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const generateQRCodes = async () => {
  try {
    console.log('📱 Generating QR codes for Main_Taste...\n');

    // Create QR codes directory if it doesn't exist
    const qrDir = path.join(__dirname, 'public', 'qr-codes');
    if (!fs.existsSync(qrDir)) {
      fs.mkdirSync(qrDir, { recursive: true });
    }

    // QR Code configurations
    const qrCodes = [
      {
        name: 'Menu QR Code',
        url: 'http://localhost:3000/menu',
        filename: 'menu-qr.png',
        description: 'Scan to view our full menu'
      },
      {
        name: 'Order Online QR Code',
        url: 'http://localhost:3000/order',
        filename: 'order-qr.png',
        description: 'Scan to place an order'
      },
      {
        name: 'Make Reservation QR Code',
        url: 'http://localhost:3000/reservations',
        filename: 'reservation-qr.png',
        description: 'Scan to make a reservation'
      },
      {
        name: 'Leave Review QR Code',
        url: 'http://localhost:3000/reviews',
        filename: 'review-qr.png',
        description: 'Scan to leave a review'
      },
      {
        name: 'Table 1 QR Code',
        url: 'http://localhost:3000/table/1',
        filename: 'table-1-qr.png',
        description: 'Table 1 - Order from your table'
      },
      {
        name: 'Table 2 QR Code',
        url: 'http://localhost:3000/table/2',
        filename: 'table-2-qr.png',
        description: 'Table 2 - Order from your table'
      },
      {
        name: 'Table 3 QR Code',
        url: 'http://localhost:3000/table/3',
        filename: 'table-3-qr.png',
        description: 'Table 3 - Order from your table'
      },
      {
        name: 'Table 4 QR Code',
        url: 'http://localhost:3000/table/4',
        filename: 'table-4-qr.png',
        description: 'Table 4 - Order from your table'
      },
      {
        name: 'Table 5 QR Code',
        url: 'http://localhost:3000/table/5',
        filename: 'table-5-qr.png',
        description: 'Table 5 - Order from your table'
      },
      {
        name: 'WiFi QR Code',
        url: 'WIFI:T:WPA;S:MainTaste_Guest;P:maintaste2025;H:false;;',
        filename: 'wifi-qr.png',
        description: 'WiFi: MainTaste_Guest | Password: maintaste2025'
      }
    ];

    // Generate QR codes
    for (const qr of qrCodes) {
      const filePath = path.join(qrDir, qr.filename);
      
      await QRCode.toFile(filePath, qr.url, {
        color: {
          dark: '#000000',  // Black dots
          light: '#FFFFFF'  // White background
        },
        width: 300,
        margin: 2,
        errorCorrectionLevel: 'M'
      });

      console.log(`✅ Generated: ${qr.name} -> ${qr.filename}`);
    }

    // Create an HTML file to display all QR codes
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Main_Taste QR Codes</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; }
        h1 { color: #667eea; text-align: center; margin-bottom: 40px; }
        .qr-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
        .qr-card { 
            background: white; 
            border-radius: 10px; 
            padding: 20px; 
            text-align: center; 
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .qr-card h3 { color: #333; margin-bottom: 10px; }
        .qr-card p { color: #666; font-size: 14px; margin-bottom: 15px; }
        .qr-code { max-width: 200px; height: auto; margin: 0 auto; }
        .url { 
            background: #f8f9fa; 
            padding: 8px; 
            border-radius: 5px; 
            font-family: monospace; 
            font-size: 12px; 
            word-break: break-all; 
            margin-top: 10px;
        }
        .footer { text-align: center; margin-top: 40px; color: #666; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🍽️ Main_Taste QR Codes</h1>
        <div class="qr-grid">
            ${qrCodes.map(qr => `
                <div class="qr-card">
                    <h3>${qr.name}</h3>
                    <p>${qr.description}</p>
                    <img src="qr-codes/${qr.filename}" alt="${qr.name}" class="qr-code">
                    <div class="url">${qr.url}</div>
                </div>
            `).join('')}
        </div>
        <div class="footer">
            <p>📱 Print these QR codes and place them around your restaurant!</p>
            <p>Generated on ${new Date().toLocaleDateString()}</p>
        </div>
    </div>
</body>
</html>
    `;

    const htmlPath = path.join(__dirname, 'public', 'qr-codes.html');
    fs.writeFileSync(htmlPath, htmlContent);

    console.log(`\n✅ Generated QR codes HTML page: ${htmlPath}`);
    console.log('\n🎉 QR Code generation completed!');
    console.log('\n📋 USAGE INSTRUCTIONS:');
    console.log('========================');
    console.log('1. View all QR codes: Open public/qr-codes.html in your browser');
    console.log('2. Print QR codes for tables and place them on each table');
    console.log('3. Place menu QR code at entrance and on tables');
    console.log('4. Use WiFi QR code for customer convenience');
    console.log('\n🔗 QR Code Files Location: public/qr-codes/');
    console.log('\n🌐 Test URLs:');
    qrCodes.forEach(qr => {
      if (!qr.url.startsWith('WIFI:')) {
        console.log(`   ${qr.description}: ${qr.url}`);
      }
    });

  } catch (error) {
    console.error('❌ Error generating QR codes:', error);
  }
};

generateQRCodes();
