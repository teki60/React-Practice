export default function TabButton({children, onSelect,isSelected}){
    
    // function clickHandler(value){
    //     console.log(`Clicked by ${value}`)
    // }
    
    
    return (
        <li>
            <button className={isSelected ? 'active' : null} onClick={onSelect}>{children}</button>
        </li>
    )
}