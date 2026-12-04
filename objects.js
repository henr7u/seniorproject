function lerpAngle(a, b, t) {
  const TAU = 2 * Math.PI;
  const delta = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
  return ((a + delta * t) % TAU + TAU) % TAU;
}

function updateObjects(timestamp) {
	let time = timestamp * .001;

	for (let i = 0; i < objects.length; i++) {
		let curpos = objects[i].pos;
		let target;
		const origin = objects[i].origin;
		if (selected == -1) target = origin;
		else if (selected == i) target = objects[i].select;
		else target = [
			origin[0] + offscreenoffset[0],
			origin[1] + offscreenoffset[1],
			origin[2] + offscreenoffset[2],
		];
			
		const posSmooth = .04;
		let pos = [
			mix(curpos[0], target[0], posSmooth),
			mix(curpos[1], target[1], posSmooth),
			mix(curpos[2], target[2], posSmooth)
		];

		let spin = objects[i].spin;
		let rot = [
			time * spin[0] + spin[3],
			time * spin[1] + spin[4],
			time * spin[2] + spin[5]
		];

		let mousemotion = [
			-mouse.y / canvas.height * 3.,
			mouse.x / canvas.width * 3.,
			((mouse.x - mouse.y) / (canvas.width + canvas.height) * 1.) // a little flair
		];

		let idleco = objects[i].idle;
		let idle = [
			time * idleco[0] + idleco[3] + mousemotion[0],
			time * idleco[1] + idleco[4] + mousemotion[1],
			time * idleco[2] + idleco[5] + mousemotion[2]
		];

		let t = rects[i].t;
		rot = [
			lerpAngle(rot[0], idle[0], t),
			lerpAngle(rot[1], idle[1], t),
			lerpAngle(rot[2], idle[2], t)
		];

		objects[i].pos = pos;
		objects[i].rot = rot;
	}

	requestAnimationFrame(updateObjects);
}

requestAnimationFrame(updateObjects);

var selected = -1;

function checkClickObjects() {
	for (let o = 0; o < objects.length; o++) {
		let rect = rects[o];

		if (rect.is) {
			selected = selected == o ? -1 : o;
			rect.selected = selected == o;
			if (selected == o) loadContent(o);
			else if (selected == -1) unloadContent(o);
		}

	}
}

const hintelem = document.getElementById('hint');

var loadedcontent = [];
function loadContent(idx) {
	var content = rects[idx].content;
	loadedcontent = content.children;
	content.hidden = false;

	for (let i = 0; i < loadedcontent.length; i++) {
		const item = loadedcontent[i];
		item.showtime = -i * .12 - .6;
	}

	hintelem.textContent = 'Click the object again to exit';
}

function unloadContent() {
	for (let i = 0; i < loadedcontent.length; i++) {
		const item = loadedcontent[i];
		item.showtime = .1 + (loadedcontent.length - i) * .08;
	}

	hintelem.textContent = 'Hover over some of the objects to learn about my project!';
}

function nicefalloff(x, slope, end, time) {
	let p = end * time / (slope * time - end);
	let f = end * ((time + p) / time) * (x / (x + p));
	if (x < 0) return 0;
	if (x > time) return end;
	return f;
}

function updateContentItem(item) {
	const t = item.showtime;

	item.hidden = t < 0;

	const per = nicefalloff(t, 10, 1, .6);

	const orig = item.origcontent;
	item.textContent = orig.slice(0, per * orig.length + 1);
}

// presave and hide everything
document.querySelectorAll('[class^="content_"]').forEach((el, i) => {
	el.hidden = true;
	el.origcontent = el.textContent;
});

// set colors
document.querySelectorAll('[id^="content_"]').forEach((el, i) => { // get divs
	for (const elem of el.children) {
		const obj = objects.find(o => o.id == el.id.slice(8)); // find object with right id
		elem.style.color = obj.color;
	}
});


var lastT = null;
function updateContents(now) {
	const dt = lastT === null ? 0 : (now - lastT) / 1000;
	lastT = now;

	for (let i = 0; i < loadedcontent.length; i++) {
		const item = loadedcontent[i];
		item.showtime += selected == -1 ? -dt : dt;
		updateContentItem(item);
	}

	requestAnimationFrame(updateContents);
}

requestAnimationFrame(updateContents);


canvas.addEventListener('click', checkClickObjects)