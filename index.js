function showPage(pageId) {
  const pages = document.querySelectorAll('.page');

  pages.forEach(page => {
    page.classList.remove('active');
  });

  document.getElementById(pageId).classList.add('active');
}

function downloadjps(version) {
  if (version === 1.0) {
    window.location.href="https://www.dropbox.com/scl/fi/0buiixhxp3eyrzkb8l7i6/JPS-v.1.0.0.rar?rlkey=wy0mahpp0vga56kn7ncdnd855&st=ph62d336&dl=1"
  } else if (version === 1.1) {
    window.location.href="https://www.dropbox.com/scl/fi/rv68hwni8far88x8flv2h/JPS-v.1.1.0.rar?rlkey=1j1t34lsx4h5b0l5f4a13m295&st=yrjqi9zb&dl=1"
  } else if (version === 1.2) {
    window.location.href="https://www.dropbox.com/scl/fi/v7841bl5dklilcxj9osfp/JPS-v.1.2.0.rar?rlkey=pes1lbdfv2h9lue1not9g0zhy&st=977e2hvy&dl=1"
  } else if (version === 1.25) {
    window.location.href="https://www.dropbox.com/scl/fi/1d3mne2l7e0n3z9sx4duh/JPS-v.1.2.5.rar?rlkey=ss6fckomykq687rfxsf9pu2rz&st=gtwu05vq&dl=1"
  } else {
    console.log("Nenhuma versão compatível")
  }
}

function downloadcli(version, fj) {
  if (version === 1.0&&fj === 1.2) {
    window.location.href="https://www.dropbox.com/scl/fi/mrxh37uli8jbmxbd4ft8r/JPS-CLI-v1.0-for-v1.2.rar?rlkey=svmqwjf9m4ldu99no2d517w0p&st=pbtzzvi6&dl=1"
  } else if (version === 1.1&&fj === 1.2) {
    window.location.href="https://www.dropbox.com/scl/fi/iprgv1u1dad4p8paq9sun/JPS-CLI-v1.1-for-v1.2.rar?rlkey=xtqiyxknejyqmgwm8zw9dtrul&st=sftxj6rr&dl=1"
  } else if (version === 1.0&&fj === 1.25) {
    window.location.href="https://www.dropbox.com/scl/fi/7965xhnkuixntoxpt0xse/JPS-CLI-v.1.1.0-for-JPS-v.1.2.5.rar?rlkey=eic8bf7cq9je3e4262mddanv6&st=edhbesud&dl=1"
  } else if (version === 1.1&&fj === 1.25) {
    window.location.href="https://www.dropbox.com/scl/fi/7965xhnkuixntoxpt0xse/JPS-CLI-v.1.1.0-for-JPS-v.1.2.5.rar?rlkey=eic8bf7cq9je3e4262mddanv6&st=wgwax6wy&dl=1"
  } else {
    console.log("Nenhuma versão compatível")
  }
}