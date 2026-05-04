const btnContainer = document.querySelector('#btnContainer')
const galleryImgContainer = document.querySelector('#galleryImgContainer');
const mainImgContainer = document.querySelector('#mainImgContainer')

// Images 
const imagesList = [
    {
        src: "assets/1.jpg",
        alt: "image1",
        title: "title1",
        tags: ['sunset', 'water', 'warm']
    },
    {
        src: "assets/2.jpg",
        alt: "image2",
        title: "title2",
        tags: ['sky', 'balloons', 'blue']
    },
    {
        src: "assets/3.jpg",
        alt: "image3",
        title: "title3",
        tags: ['sunset', 'sky', 'warm']
    },
    {
        src: "assets/4.jpg",
        alt: "image4",
        title: "title4",
        tags: ['balloons', 'summer', 'warm']
    },
    {
        src: "assets/5.jpg",
        alt: "image5",
        title: "title5",
        tags: ['sky', 'dark', 'clouds']
    },
    {
        src: "assets/6.jpg",
        alt: "image6",
        title: "title6",
        tags: ['mountains', 'winter', 'blue']
    },
    {
        src: "assets/7.jpg",
        alt: "image7",
        title: "title7",
        tags: ['sunset', 'warm', 'clouds']
    },
    {
        src: "assets/8.jpg",
        alt: "image8",
        title: "title8",
        tags: ['dark', 'plants', 'winter']
    }
]

// We get array of tags from the images to create later the tag-buttons
const getTagList = () => {
    // Flatten tags  from the imageList array
    let AllTags = imagesList.flatMap(img => img.tags)

    //Remove duplicates entries. 
    return AllTags.filter((tag, index, arr) => arr.indexOf(tag) === index)
}

// We need to get the list of images linked with a specific tag.
const getImageByTag = (tag) => {

    return imagesList.filter((img) => img.tags.includes(tag))
}

// Create buttons based on tags.
const createButtons = tagList => {
    const fragment = document.createDocumentFragment()
    tagList.forEach(tag => {
        const btn = document.createElement('BUTTON')
        btn.textContent = tag
        btn.dataset.tag = tag
        btn.classList = 'tagBtn'
        fragment.append(btn)
    })
    btnContainer.append(fragment)
}

const keepValidImages = (tag) => {

    // get images that are currently on the screen
    const currentImgElements = galleryImgContainer.querySelectorAll('.imgItem');
    //console.log(currentImgElements)

    // remove images that dont have the clicked tag
    currentImgElements.forEach(img => {
        const itemTags = img.getAttribute('data-tags').split(',');
        // console.log(itemTags)
        if (!itemTags.includes(tag)) {
            img.parentElement.remove();
        }
    });
}

const getMainImg = () => {
    return mainImgContainer.querySelector('img')
}
const setMainImg = (imageData) => {
    let mainImg = document.createElement('IMG')
    mainImg.src = imageData.src
    mainImg.alt = imageData.alt
    mainImg.title = imageData.title
    mainImg.dataset.tags = imageData.tags
    //console.log(mainImg)
    mainImgContainer.append(mainImg)
}
// Showing images by tag after button click.
const showGalleryImages = selectedTag => {

    // keep valid images that have commun tag on the dom.
    keepValidImages(selectedTag)

    // get valid images that will remains on the screen after next tag click
    const validImages = getImageByTag(selectedTag);
    const fragment = document.createDocumentFragment();

    validImages.forEach(imageData => {

        //console.log(imageData)

        // Check if the current image is already in the dom by comparing with 'src' property
        //return img element if existing ,otherwise null 
        const isAlreadyDisplayed = galleryImgContainer.querySelector(`img[src="${imageData.src}"]`);

        //console.log(isAlreadyDisplayed)

        // if null means isnot displayed so we need to add the current img to dom
        if (!isAlreadyDisplayed) {
            const singleImgContainer = document.createElement('DIV');
            const img = document.createElement('IMG');

            img.alt = imageData.alt;
            img.src = imageData.src;
            img.title = imageData.title;
            img.classList = 'imgItem';
            //      img.setAttribute('data-tags', imageData.tags);
            img.dataset.tags = imageData.tags

            singleImgContainer.append(img);
            fragment.append(singleImgContainer);
        }
    });

    galleryImgContainer.append(fragment);
};

// Button click event
btnContainer.addEventListener("click", e => {

    let tag = e.target.dataset.tag
    // console.log(tag)

    if (tag) {
        showGalleryImages(tag)
        //     console.log('Entred button click')
    }
})

const swapMainImg = (oldImg, newImg) => {
    if (oldImg) {
        // save data in temporary variables
        const tempSrc = oldImg.src;
        const tempAlt = oldImg.alt;
        const tempTitle = oldImg.title;
        const tempTags = oldImg.dataset.tags;

        // swap properties
        oldImg.src = newImg.src;
        oldImg.alt = newImg.alt;
        oldImg.title = newImg.title;
        oldImg.dataset.tags = newImg.dataset.tags;

        newImg.src = tempSrc;
        newImg.alt = tempAlt;
        newImg.title = tempTitle;
        newImg.dataset.tags = tempTags;

    } else {

        //if main img does not exist yet.
        setMainImg(newImg);
    }

}

const setMainTitle = (title) => {
    const imageTitle = mainImgContainer.previousElementSibling
    imageTitle.textContent = title
}

galleryImgContainer.addEventListener("click", e => {

    if (e.target.tagName === 'IMG') {
        const desiredMainImg = e.target;
        const currentMainImg = getMainImg();
        const mainTitle = `Title of ${desiredMainImg.title}`
        //console.log(mainTitle)

        setMainTitle(mainTitle)
        swapMainImg(currentMainImg, desiredMainImg)

    }
})

createButtons(getTagList())