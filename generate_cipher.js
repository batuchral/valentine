const encrypt = (text, key) => {
    let result = '';
    for (let i = 0; i < text.length; i++) {
        let charCode = text.charCodeAt(i) ^ key.charCodeAt(i % key.length);
        result += String.fromCharCode(charCode);
    }
    return Buffer.from(result, 'binary').toString('base64');
};

console.log(encrypt("Happy valentines Anie, Have a nice day", "mid sommer"));
