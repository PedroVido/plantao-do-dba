---
title: "ORA-15137: The ASM cluster is in rolling patch state"
date: 2026-11-10
tech: Oracle
topic: Alta disponibilidade
summary: Recentemente me deparei com o erro ORA-15137 enquanto estava adicionando discos a um ambiente Oracle RAC de 2 nodes. Dessa forma decidi criar esse post pois pode ser...
---

Recentemente me deparei com o erro ORA-15137 enquanto estava adicionando discos a um ambiente Oracle RAC de 2 nodes. Dessa forma decidi criar esse post pois pode ser de grande ajuda!

Em ambientes Produtivos OnPremises é bem comum atividades de adição de discos periódicas pois se tratam de ambientes em Data Centers de clientes onde a gerência é toda ou da consultoria a qual foi contratada para gerenciar o ambiente ou da própria empresa que tem seu time de DBAs e eles executam essa atividade.

Assim como aplicações de patchs e atualizações de versões que são feitas de forma trimestral ou semestral de acordo com a janela de atividade acordada.

Dessa forma peguei o seguinte erro conforme abaixo:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjfIiz9PgTdPsYyUSF_sDqc-nvWKkO79C_HZQiauT29pzd_M5syTUlEZjDXKrvyTgPMaAPEyGsfAhn2ZCY9pHKu3195BUbvr-WK2Zr5kg7qnZ2pg00IBwUB0gDu71S1sosm2ywht031u6KdBPBtcX-uN9r_odkDwk12n9xfbl99XyswXNTUAHDSqMrEFvyu/w683-h159/image.png)

O erro acima informa que o ambiente se encontra em "Rolling Patch State, o que indica que foi feita uma aplicação de patch mal sucedida ou mesmo que o patch tenha sido aplicado com sucesso, por algum motivo o OCR não foi atualizado e o ambiente voltou para o estado "Normal".

Embora o cluster em estado "Rolling Patch Level" funcione normalmente, atividades a nível de CRS como adicionar um disco ao ASM apresentará esse erro, qualquer outra atividade via CRS também apresentará o mesmo sintoma pois não são permitidas nesse estado.

Dessa forma para retornar o banco para estado Normal devemos realizar alguns passos:

Validação dos dois nodes quanto ao Nível de Patch:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgAs3Cvu9aLf4W7U-slqJdNVQtkNlxnstrmO4alcYYfJiGIIMAIkrhM51WPBnAIBjbDLdCNubyVsAu8VP4UtFXEeEWa8OZQOY56_2yl3SGp7dI4hj1VTxHpiX0EwKqHjuMzFW2StVlbinqHANUMXLmXWdqgU_wGiItYY1i5HSL5uWb9KoxQltf2Mby9ZDC7/w674-h65/image.png)

Alterando o estado do Cluster:

Após isso executaremos - "clscfg -patch" para atualizar o nível de patch para o patch aplicado no ambiente e depois - crsctl stop rollingpatch para retornar a instância para o modo NORMAL:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjZSQKawcdKybN4EmdyVfHNn7CZazE2bO_fmy_VEK3JvymJToaSJW5E8tszWWYVA3vHUks6vRnc_0VIXD3wRdZ2fGMSwS2AY0IWZd6-oG8eJD1Y9a8oingHfRPsepnVzp8IYNhOFZevq92hph8iD49pVMSfK9ZRX6F7Me69Oe9A1XjCWHIA0tkPtlP8F1Zg/w666-h98/image.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjFU_Uez1csqcguqCLueH8CKkaBGZlwGBFztgAtkAUV0msdxPGopmCR-reTU_RzGKuIGOwVZLSYNWn3ZzCPrePBibHzcT486OgymgWxIZM9ZQiGT8UYw4fS9qcP-8L4oUFge4wUas_hJRxb6dk9-IbWIrtIjXLmELbm2kicycOIVvkh7smFasMRFoUSWGcN/w665-h33/image.png)

No log acima podemos ver que o OCR foi atualizado com as informações do Patch 4245408710 mas ainda ficou em "Rolling Patch" e após o comando de Stop o mesmo retornou para o estado normal como deveria. Dessa forma podemos agora adicionar os discos normalmente e analisar com mais calma o motivo de a aplicação de Patch ter travado neste estado mas isso é assunto para outro post.

Referências

- [ORA-15137: The ASM cluster is in rolling patch state](https://www.rupeshghubade.com/2025/12/ora-15137-asm-cluster-is-in-rolling.html)

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
