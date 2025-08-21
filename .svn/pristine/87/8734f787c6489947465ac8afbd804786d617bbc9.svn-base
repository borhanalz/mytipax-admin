export const updateObject = (oldObject, updatedProperties) => {
    return {
        ...oldObject,
        ...updatedProperties
    };
};

export const checkValidity = (value, roles) => {
    let isValid = true;
    if (!roles) {
        return true;
    }
    if (roles.required) {
        if (value == null || value == undefined) {
            isValid = false
        } else {
            isValid = value.trim() !== '' && isValid;
        }
    }
    if (roles.minLenght) {
        isValid = value.length >= roles.minLenght && isValid;
    }
    if (roles.maxLength) {
        isValid = value.length <= roles.maxLength && isValid;
    }
    if (roles.isEmail) {
        isValid = value.length <= roles.maxLength && isValid;
    }
    if (roles.justNumber) {
        isValid = !isNaN(value) && isValid;
    }
    if (roles.isMobile) {
        // var mobileRegex = /^[+][0-9]{10,}[0-9]*$|^[0][0-9]{10,}[0-9]*$|^[00][0-9]{10,}[0-9]*$/
        // isValid = mobileRegex.test(value)
    }
    return isValid;
}