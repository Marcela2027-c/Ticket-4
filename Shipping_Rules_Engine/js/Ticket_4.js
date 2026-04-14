function ShippingType(){
    let weight = Number(document.getElementById("weight_content").value)
    let isInternational = document.getElementById("isInternational").value === "true"
    let isUrgent = document.getElementById("isUrgent").value === "true"

    if(weight > 10){
        document.getElementById("ShippingType").textContent = "You have an extra cost"
    }
    if(isInternational){
        document.getElementById("ShippingType").textContent = "You have an special rate"
    }
    if(isUrgent){    
        document.getElementById("ShippingType").textContent = "It is a priority"
  }
}