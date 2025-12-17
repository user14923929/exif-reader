const cameraElement = document.getElementById('camera')
const dateElement = document.getElementById('date')
const isoElement = document.getElementById('iso')

document.getElementById("file").addEventListener("change", function (e) {
    const file = e.target.files[0]

    document.getElementById('metadata').className = "show"

    EXIF.getData(file, function () {
        CameraINFO = EXIF.getTag(this, "Model")
        cameraElement.innerText = `${CameraINFO}`
        if (CameraINFO !== undefined) {
            cameraElement.href = `https://www.google.com/search?q=${CameraINFO}`
        } else {
            cameraElement.href = `https://www.google.com/search?q=404`
        }
        dateElement.innerText = `Date: ${EXIF.getTag(this, "DateTime")}`
        isoElement.innerText = `ISO: ${EXIF.getTag(this, "ISOSpeedRatings")}`
    })
})