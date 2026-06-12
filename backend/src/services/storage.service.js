const ImageKit = require("@imagekit/nodejs");

// FIXED: Changed 'imageKit' to 'ImageKit' to strictly match your require name above
const imagekit = new ImageKit({
    privateKey:process.env.IMAGE_KIT_PRIVATE_KEY,
});

// FIXED: Changed 'Buffer' parameter casing to completely match your internal variable use
async function uploadFile(buffer) {

    console.log(buffer);

    const result = await imagekit.files.upload({

        file:buffer.toString("base64"),
        fileName: "image.jpg",
    });

    return result;  
}
module.exports = {
    uploadFile,
};
