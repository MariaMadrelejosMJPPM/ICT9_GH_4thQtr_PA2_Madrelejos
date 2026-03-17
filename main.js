// Participation Activity 2
function compute_rank() {
    let math_score = Number(document.getElementById('math_score').value);

    if (math_score >= 95 && math_score <= 100) {
        window.alert('Gold')
    }

    else if (math_score >= 90 && math_score <= 100) {
        window.alert('Silver')
    }

    else if (math_score >= 85 && math_score <= 100) {
        window.alert('Bronze')
    }

    else if (math_score >= 80 && math_score <= 100) {
        window.alert('Merit')
    }

    else
    { window.alert('Invalid') }
}