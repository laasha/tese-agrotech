const fs = require('fs');
const path = 'c:\\Users\\Lenovo Yoga\\Downloads\\თესე-_-tese (3)\\frontend\\ConsultationForm.tsx';
try {
    if (fs.existsSync(path)) {
        fs.unlinkSync(path);
        console.log('File deleted successfully');
    } else {
        console.log('File does not exist');
    }
} catch (err) {
    console.error('Error deleting file:', err);
}
