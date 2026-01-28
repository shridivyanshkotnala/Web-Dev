export const getInitials = (fullName) =>{
    const names = fullName.split(' ');
    const initials = names.slice(0,2).map(name => name[0].toUpperCase()).join('');
    return initials;
}
//It will return first two initials of the name provided
// like "John Doe" will return "JD" , this is used in user avatar component