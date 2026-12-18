.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1729 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1729 demo

grafico:
	./bin/ara1729 grafico assets/grafico.svg

serve:
	./bin/ara1729 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1729 grafico /tmp/ara1729-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1729-grafico-check.svg
	./bin/ara1729 demo > /dev/null
	./bin/ara1729 play exemplo/jogada.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
